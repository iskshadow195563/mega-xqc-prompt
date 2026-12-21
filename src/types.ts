/**
 * Shared runtime constants and wire contract for `MEGA xQc Prompt`.
 * Kept free of Node or browser-only imports so both halves can use it.
 * @module dsh-mega-xqc-prompt/types
 */

/** Rewrite backend: instant offline rule engine or host `ctx.llm` deep rewrite. */
export type XqcifyMode = 'local' | 'llm'
export const XQCIFY_MODES = ['local', 'llm'] as const

/**
 * Three-tier intensity scale:
 * - `cook`: Mild (stream-of-consciousness banter + vivid analogy)
 * - `rage`: Medium (no-slop pressure, self-check)
 * - `hivemind`: Heavy (parallel delegation and thoroughness, unless constrained)
 */
export type XqcifyIntensity = 'cook' | 'rage' | 'hivemind'
export const XQCIFY_INTENSITIES = ['cook', 'rage', 'hivemind'] as const

/** The 10 community prompt memes that can be toggled or auto-selected. */
export const XQC_MEME_IDS = [
  'swarm',
  'mega_cook',
  'zerg',
  'rage',
  'evaporate',
  'promote',
  'fired',
  'test_you',
  'no_slop',
  'hivemind',
] as const
export type XqcMemeId = (typeof XQC_MEME_IDS)[number]

export function isMemeId(value: unknown): value is XqcMemeId {
  return typeof value === 'string' && (XQC_MEME_IDS as readonly string[]).includes(value)
}

/** Output language for rewritten prompts (`'en'` default, or `'zh'`). */
export type InputLanguage = 'zh' | 'en'
export const INPUT_LANGUAGES = ['en', 'zh'] as const

/** Explicit source constraints that must override style settings. */
export const CONSTRAINT_IDS = [
  'no-subagents',
  'read-only',
  'no-commit',
  'no-network',
  'budget-cap',
  'keep-api',
] as const
export type ConstraintId = (typeof CONSTRAINT_IDS)[number]

/** Non-fatal notices returned with a successful rewrite. */
export interface RewriteWarning {
  readonly code: 'conflict-meme-suppressed' | 'protected-token-missing'
  readonly memes?: readonly XqcMemeId[]
  readonly tokens?: readonly string[]
}

/** Request payload sent from the composer dock to the host API. */
export interface XqcifyRequest {
  /** Non-empty raw composer draft. */
  readonly text: string
  /** Rewrite engine mode; defaults to `'local'`. */
  readonly mode?: XqcifyMode
  /** Intensity preset; defaults to `'rage'`. */
  readonly intensity?: XqcifyIntensity
  /** Desired output language; defaults to `'en'`. */
  readonly targetLanguage?: InputLanguage
  /** Optional explicit meme tags to weave into the rewrite. */
  readonly memes?: readonly XqcMemeId[]
  /** Optional seed/reroll counter so repeated clicks produce fresh takes. */
  readonly reroll?: number
}

/** Settled rewrite result returned by the host API. */
export interface XqcifyValue {
  /** The rewritten prompt. Local mode keeps the original text; AI mode may translate. */
  readonly rewritten: string
  /** The mode that actually produced this output. */
  readonly mode: XqcifyMode
  /** Intensity applied during rewrite. */
  readonly intensity: XqcifyIntensity
  /** Output language applied to the added voice (`'en'` or `'zh'`). */
  readonly language: InputLanguage
  /** Meme tags actually woven into this generation. */
  readonly appliedMemes: readonly XqcMemeId[]
  /** Source constraints detected and preserved by prompt / post-checks. */
  readonly constraints: readonly ConstraintId[]
  /** Non-fatal conflicts or preservation warnings the UI should surface. */
  readonly warnings: readonly RewriteWarning[]
}

/** Structured failure returned by the host API. */
export interface ApiErrorPayload {
  readonly code: string
  readonly message: string
}

export type RewriteApiResponse =
  | { readonly ok: true; readonly value: XqcifyValue }
  | { readonly ok: false; readonly error: ApiErrorPayload }
