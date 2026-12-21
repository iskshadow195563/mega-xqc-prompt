/**
 * Host entry for `MEGA xQc Prompt` (DSH 0.3.x).
 * Registers one authenticated, exact HTTP route. Local rewrites stay on this machine;
 * AI rewrites use the host's configured LLM through `ctx.llm.stream`.
 */

import type { IncomingMessage, ServerResponse } from 'node:http'
import { z } from 'zod'
import { checkPreservation, detectConstraints, selectMemesForLlm } from './constraints.ts'
import { buildXqcSystemPrompt, buildXqcUserPrompt } from './llm-prompt.ts'
import { LocalXqcifyEngine } from './local-engine.ts'
import {
  XQC_MEME_IDS,
  type ConstraintId,
  type InputLanguage,
  type RewriteWarning,
  type XqcifyIntensity,
  type XqcifyMode,
  type XqcifyValue,
  type XqcMemeId,
} from './types.ts'

export const name = 'mega-xqc-prompt'
export const inject = ['webServer']
export const REWRITE_PATH = '/mega-xqc/api/rewrite'

const DEFAULT_MODEL_SERVICE = 'agentDefaultModel'

export const Config = z.object({
  provider: z.string().trim().min(1).optional(),
  model: z.string().trim().min(1).optional(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().int().min(256).max(8192).default(4096),
  timeoutMs: z.number().int().min(1000).max(120_000).default(60_000),
  maxInputChars: z.number().int().min(100).max(50_000).default(12_000),
  maxConcurrentRequests: z.number().int().min(1).max(8).default(2),
}).superRefine((value, ctx) => {
  if ((value.provider === undefined) !== (value.model === undefined)) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      path: ['provider'],
      message: 'provider and model must be configured together',
    })
  }
})

export type HostConfig = z.infer<typeof Config>

const MemeSchema = z.enum([...XQC_MEME_IDS] as [XqcMemeId, ...XqcMemeId[]])

class ApiError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
  }
}

function safeError(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).replace(/\s+/g, ' ').slice(0, 500)
}

function writeJson(res: ServerResponse, status: number, payload: unknown): void {
  if (res.writableEnded || res.headersSent) return
  const body = JSON.stringify(payload)
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  })
  res.end(body)
}

function writeError(res: ServerResponse, status: number, code: string, message: string): void {
  writeJson(res, status, { ok: false, error: { code, message } })
}

function contentType(req: IncomingMessage): string {
  const header = req.headers['content-type']
  const raw = Array.isArray(header) ? header[0] : header
  return (raw ?? '').split(';', 1)[0]!.trim().toLowerCase()
}

async function readJsonBody(req: IncomingMessage, byteLimit: number): Promise<unknown> {
  const chunks: Buffer[] = []
  let total = 0
  let tooLarge = false
  for await (const chunk of req) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    total += buffer.length
    if (total > byteLimit) {
      tooLarge = true
      continue
    }
    chunks.push(buffer)
  }
  if (tooLarge) throw new ApiError(413, 'input-too-large', 'The draft is too large')
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  if (!raw) throw new ApiError(400, 'invalid-json', 'Request body must be JSON')
  try {
    return JSON.parse(raw) as unknown
  } catch {
    throw new ApiError(400, 'invalid-json', 'Request body must be valid JSON')
  }
}

/** Parse and apply config defaults even when a caller passes a partial object. */
export function normalizeConfig(raw: unknown = {}): HostConfig {
  return Config.parse(raw ?? {})
}

function buildRequestSchema(config: HostConfig) {
  return z.object({
    text: z.string().trim().min(1).max(config.maxInputChars),
    mode: z.enum(['local', 'llm']).default('local'),
    intensity: z.enum(['cook', 'rage', 'hivemind']).default('rage'),
    targetLanguage: z.enum(['en', 'zh']).default('en'),
    memes: z.array(MemeSchema).max(XQC_MEME_IDS.length).default([])
      .transform((memes) => [...new Set(memes)]),
    reroll: z.number().int().min(0).max(1_000_000).optional(),
  }).strict()
}

type ValidatedRequest = {
  text: string
  mode: XqcifyMode
  intensity: XqcifyIntensity
  targetLanguage: InputLanguage
  memes: XqcMemeId[]
  reroll?: number
}

function validateRequest(value: unknown, config: HostConfig): ValidatedRequest {
  const parsed = buildRequestSchema(config).safeParse(value)
  if (parsed.success) return parsed.data as ValidatedRequest
  const tooLarge = parsed.error.issues.some(
    (issue) => issue.code === 'too_big' && issue.path.length === 1 && issue.path[0] === 'text',
  )
  if (tooLarge) throw new ApiError(413, 'input-too-large', 'The draft is too large')
  throw new ApiError(400, 'invalid-request', 'Request fields are missing or invalid')
}

function resolveRoute(ctx: any, config: HostConfig): { provider: string; model: string } | null {
  if (config.provider && config.model) return { provider: config.provider, model: config.model }
  try {
    const selection = ctx.get?.(DEFAULT_MODEL_SERVICE)?.currentSelection?.()
    if (typeof selection?.provider === 'string' && selection.provider
      && typeof selection?.model === 'string' && selection.model) {
      return { provider: selection.provider, model: selection.model }
    }
  } catch {
    // A missing or resetting default model is reported as a structured route error below.
  }
  return null
}

/**
 * Build the authenticated route handler. Exported for contract tests; production mounts
 * it through `apply` with the default `required` admission policy.
 */
export function createRewriteHandler(ctx: any, rawConfig: unknown = {}): (
  req: IncomingMessage,
  res: ServerResponse,
  peer?: { signal?: AbortSignal },
) => Promise<void> {
  const config = normalizeConfig(rawConfig)
  const localEngine = new LocalXqcifyEngine()
  const bodyByteLimit = Math.min(1024 * 1024, Math.max(16 * 1024, config.maxInputChars * 8 + 8192))
  let activeLlmRequests = 0

  async function runLlmRewrite(
    input: ValidatedRequest,
    peer?: { signal?: AbortSignal },
  ): Promise<XqcifyValue> {
    const llm = ctx.get?.('llm')
    if (!llm || typeof llm.stream !== 'function') {
      throw new ApiError(503, 'llm-unavailable', 'The DSH LLM service is not available')
    }
    const route = resolveRoute(ctx, config)
    if (!route) {
      throw new ApiError(422, 'no-model-route', 'No default LLM route is configured')
    }
    if (activeLlmRequests >= config.maxConcurrentRequests) {
      throw new ApiError(429, 'too-many-requests', 'Another AI rewrite is still running')
    }

    const constraints: ConstraintId[] = detectConstraints(input.text)
    const selected = selectMemesForLlm(input.intensity, input.memes, constraints)
    activeLlmRequests += 1

    const controller = new AbortController()
    let timedOut = false
    const timer = setTimeout(() => {
      timedOut = true
      controller.abort(new Error('MEGA_XQC_TIMEOUT'))
    }, config.timeoutMs)
    const abortFromPeer = (): void => controller.abort(new Error('MEGA_XQC_CLIENT_ABORTED'))
    if (peer?.signal) {
      if (peer.signal.aborted) abortFromPeer()
      else peer.signal.addEventListener('abort', abortFromPeer, { once: true })
    }

    try {
      const options: Record<string, unknown> = {
        provider: route.provider,
        model: route.model,
        messages: [{
          role: 'user',
          content: [{ type: 'text', text: buildXqcUserPrompt(input.text) }],
        }],
        system: buildXqcSystemPrompt(input.targetLanguage, input.intensity, selected.memes, constraints),
        maxTokens: config.maxTokens,
        signal: controller.signal,
      }
      if (config.temperature !== undefined) options.temperature = config.temperature

      const stream = llm.stream(options)
      const parts: string[] = []
      let finish: { kind?: string; failure?: { message?: string } } | null = null

      for await (const chunk of stream as AsyncIterable<any>) {
        if (timedOut) throw new ApiError(504, 'llm-timeout', 'The AI rewrite timed out')
        if (peer?.signal?.aborted) throw new ApiError(499, 'client-aborted', 'The client cancelled the request')
        if (!chunk || typeof chunk !== 'object') continue
        if (chunk.type === 'text-delta' && typeof chunk.text === 'string') {
          parts.push(chunk.text)
        } else if (chunk.type === 'text' && typeof chunk.text === 'string') {
          parts.push(chunk.text)
        } else if (chunk.type === 'finish') {
          finish = chunk.reason ?? null
          break
        }
      }

      if (timedOut) throw new ApiError(504, 'llm-timeout', 'The AI rewrite timed out')
      if (peer?.signal?.aborted) throw new ApiError(499, 'client-aborted', 'The client cancelled the request')
      if (!finish) throw new ApiError(502, 'llm-incomplete', 'The AI response ended before completion')
      if (finish.kind === 'max-tokens') {
        throw new ApiError(502, 'llm-truncated', 'The AI response was cut off at the token limit')
      }
      if (finish.kind !== 'stop') {
        ctx.logger?.warn?.(`[mega-xqc-prompt] LLM stream failed: ${failureDetail(finish)}`)
        throw new ApiError(502, 'llm-failed', 'The AI rewrite failed')
      }

      const rewritten = parts.join('').trim()
      if (!rewritten) throw new ApiError(502, 'llm-empty', 'The AI rewrite returned no text')

      const warnings: RewriteWarning[] = [
        ...selected.warnings,
        ...checkPreservation(input.text, rewritten),
      ]

      return {
        rewritten,
        mode: 'llm',
        intensity: input.intensity,
        language: input.targetLanguage,
        appliedMemes: selected.memes,
        constraints,
        warnings,
      }
    } catch (error) {
      if (timedOut) throw new ApiError(504, 'llm-timeout', 'The AI rewrite timed out')
      if (peer?.signal?.aborted) throw new ApiError(499, 'client-aborted', 'The client cancelled the request')
      if (error instanceof ApiError) throw error
      ctx.logger?.warn?.(`[mega-xqc-prompt] LLM request failed: ${safeError(error)}`)
      throw new ApiError(502, 'llm-failed', 'The AI rewrite failed')
    } finally {
      clearTimeout(timer)
      peer?.signal?.removeEventListener('abort', abortFromPeer)
      activeLlmRequests -= 1
    }
  }

  return async (req, res, peer) => {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      writeError(res, 405, 'method-not-allowed', 'Use POST for this route')
      return
    }

    try {
      if (contentType(req) !== 'application/json') {
        throw new ApiError(415, 'unsupported-media-type', 'Content-Type must be application/json')
      }
      const raw = await readJsonBody(req, bodyByteLimit)
      const input = validateRequest(raw, config)

      if (input.mode === 'local') {
        const local = localEngine.rewrite(input.text, {
          intensity: input.intensity,
          targetLanguage: input.targetLanguage,
          memes: input.memes,
          reroll: input.reroll,
        })
        writeJson(res, 200, { ok: true, value: { ...local, mode: 'local' } satisfies XqcifyValue })
        return
      }

      const value = await runLlmRewrite(input, peer)
      writeJson(res, 200, { ok: true, value })
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === 'client-aborted') return
        writeError(res, error.status, error.code, error.message)
        return
      }
      ctx.logger?.warn?.(`[mega-xqc-prompt] Unexpected request error: ${safeError(error)}`)
      writeError(res, 500, 'internal-error', 'The rewrite request failed')
    }
  }
}

function failureDetail(finish: { kind?: string; failure?: { message?: string } }): string {
  const message = finish.failure?.message ? `: ${finish.failure.message}` : ''
  return `${finish.kind ?? 'unknown'}${message}`.slice(0, 500)
}

export function apply(ctx: any, rawConfig: unknown = {}): void {
  const handler = createRewriteHandler(ctx, rawConfig)
  ctx.effect(
    () => ctx.webServer.register({
      auth: 'required',
      kind: 'exact',
      path: REWRITE_PATH,
      handler,
    }),
    'mega-xqc-prompt: rewrite route',
  )
}

export default { name, inject, Config, apply }
