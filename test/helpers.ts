import { Readable } from 'node:stream'
import { REWRITE_PATH } from '../src/host.ts'

export type Handler = (
  req: any,
  res: any,
  peer?: { signal?: AbortSignal },
) => Promise<void>

export interface MockResult {
  status: number
  headers: Record<string, string | string[] | number>
  body: string
  json: any
}

export function makeRequest(
  body: string | Record<string, unknown> | undefined,
  options: { method?: string; headers?: Record<string, string>; url?: string } = {},
): any {
  const text = body === undefined ? '' : typeof body === 'string' ? body : JSON.stringify(body)
  const req = Readable.from(text ? [Buffer.from(text)] : []) as any
  req.method = options.method ?? 'POST'
  req.url = options.url ?? REWRITE_PATH
  req.headers = {
    'content-type': 'application/json',
    ...(options.headers ?? {}),
  }
  return req
}

export function makeResponse(): { res: any; done: Promise<MockResult> } {
  let resolveDone!: (value: MockResult) => void
  const done = new Promise<MockResult>((resolve) => { resolveDone = resolve })
  const res: any = {
    statusCode: 200,
    headersSent: false,
    writableEnded: false,
    headers: {} as Record<string, string | string[] | number>,
    setHeader(name: string, value: string | string[]) {
      this.headers[name.toLowerCase()] = value
    },
    writeHead(status: number, headers: Record<string, string | number> = {}) {
      this.statusCode = status
      this.headersSent = true
      for (const [name, value] of Object.entries(headers)) this.headers[name.toLowerCase()] = value
      return this
    },
    end(chunk: unknown = '') {
      if (this.writableEnded) return this
      this.writableEnded = true
      const body = Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk ?? '')
      resolveDone({
        status: this.statusCode,
        headers: this.headers,
        body,
        json: body ? JSON.parse(body) : null,
      })
      return this
    },
  }
  return { res, done }
}

export async function invoke(
  handler: Handler,
  body: string | Record<string, unknown> | undefined,
  options: { method?: string; headers?: Record<string, string>; peer?: { signal?: AbortSignal } } = {},
): Promise<MockResult | null> {
  const req = makeRequest(body, options)
  const { res, done } = makeResponse()
  await handler(req, res, options.peer)
  if (!res.writableEnded) return null
  return done
}

export function createCtx(options: {
  selection?: { provider: string; model: string } | null
  llm?: unknown
} = {}) {
  const warnings: string[] = []
  const selection = options.selection === undefined
    ? { provider: 'test-provider', model: 'test-model' }
    : options.selection
  const ctx = {
    get(name: string) {
      if (name === 'llm') return options.llm
      if (name === 'agentDefaultModel') {
        return { currentSelection: () => selection }
      }
      return undefined
    },
    logger: {
      warn(message: string) { warnings.push(String(message)) },
    },
  }
  return { ctx, warnings }
}

export type StreamFactory = (options: any) => AsyncIterable<any>

export function createFakeLlm(factory?: StreamFactory) {
  const calls: any[] = []
  const llm = {
    stream(options: any) {
      calls.push(options)
      if (factory) return factory(options)
      return (async function* () {
        yield { type: 'text-delta', index: 0, text: 'MEGA rewritten prompt' }
        yield { type: 'finish', reason: { kind: 'stop' } }
      })()
    },
  }
  return { llm, calls }
}

export function deferred<T = void>() {
  let resolve!: (value: T | PromiseLike<T>) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((res, rej) => { resolve = res; reject = rej })
  return { promise, resolve, reject }
}

export function isSubsequence(needle: string, haystack: string): boolean {
  let index = 0
  for (const char of haystack) {
    if (index < needle.length && char === needle[index]) index += 1
  }
  return index === needle.length
}
