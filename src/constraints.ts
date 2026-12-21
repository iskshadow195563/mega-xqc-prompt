/**
 * Heuristic constraint detection, conflict suppression, and preservation checks.
 * These guardrails are deliberately conservative: they never claim semantic proof,
 * but they prevent the style layer from directly contradicting explicit limits.
 * @module dsh-mega-xqc-prompt/constraints
 */

import {
  CONSTRAINT_IDS,
  type ConstraintId,
  type RewriteWarning,
  type XqcifyIntensity,
  type XqcMemeId,
  isMemeId,
} from './types.ts'
import { INTENSITY_DEFAULT_MEMES } from './voice-data.ts'

const CONSTRAINT_PATTERNS: Readonly<Record<ConstraintId, RegExp>> = {
  'no-subagents':
    /(?:(?:不要|別|别|禁止|不許|不许|不得|不能|不允許|不允许|無需|无需|不用|先別|先别)[^。！？.!?\n]{0,28}(?:子代理|子智能體|子智能体|多代理|多智能體|多智能体|並行代理|并行代理|蜂群|swarm|zerg|sub-?agents?|parallel\s+(?:agents?|workers?)|concurren(?:t|cy)\s+(?:agents?|workers?)|spawn)|\bno\s+(?:sub-?agents?|swarms?|parallelism|parallel\s+workers?|extra\s+agents?)\b|\b(?:do\s+not|don't|never)\s+(?:spawn|use|dispatch|run)\s+(?:any\s+)?(?:sub-?agents?|swarms?|parallel\s+(?:agents?|workers?))\b)/i,
  'read-only':
    /(?:只讀|只读|只看|只分析|只檢查|只检查|僅分析|仅分析|不要修改|不要改動|不要改动|禁止修改|禁止寫入|禁止写入|不要編輯|不要编辑|不要寫入|不要写入|只給建議|只给建议|先不要動|先不要动|\b(?:read[-\s]?only|do\s+not\s+(?:modify|edit|write)|don't\s+(?:modify|edit|write)|without\s+(?:editing|modifying|writing)|no\s+(?:edits?|modifications?|writes?)|only\s+(?:analy[sz]e|review|inspect|read))\b)/i,
  'no-commit':
    /(?:(?:不要|別|别|禁止|不得|先別|先别|不用)[^。！？.!?\n]{0,14}(?:提交|commit|推送|push)|\b(?:do\s+not|don't|never|no)\s+(?:git\s+)?(?:commit|push)\b|\bwithout\s+(?:committing|pushing)\b)/i,
  'no-network':
    /(?:(?:不要|禁止|別|别|不得|不用|不許|不许)[^。！？.!?\n]{0,14}(?:聯網|联网|上網|上网|安裝依賴|安装依赖|下載依賴|下载依赖|網絡|网络|network)|(?:離線|离线)模式|完全離線|完全离线|\b(?:offline|no\s+network|do\s+not\s+(?:access|use)\s+(?:the\s+)?(?:network|internet)|don't\s+(?:access|use)\s+(?:the\s+)?(?:network|internet)|without\s+(?:network|internet|installing\s+dependencies))\b)/i,
  'budget-cap':
    /(?:(?:預算|预算|成本|費用|费用|开销|開銷|額度|额度|tokens?)[^。！？.!?\n]{0,12}(?:上限|封頂|封顶|最多|不超過|不超过|有限|限制)|(?:控制在|節省|节省|省一點|省一点|少花)[^。！？.!?\n]{0,12}(?:預算|预算|成本|費用|费用|tokens?|開銷|开销)|(?:不得|不能|不要|別|别)[^。！？.!?\n]{0,10}(?:超支|超預算|超预算|燒太多|烧太多|花太多|超額|超额)|\b(?:budget|cost|spend|tokens?)\s*(?:cap|limit|ceiling|budget)\b|\b(?:do\s+not|don't|never)\s+(?:exceed|go\s+over|evaporate|waste|burn)\s+(?:the\s+)?(?:budget|cost|limit|tokens?)\b|\b(?:keep|stay)\s+(?:it\s+)?(?:cheap|within\s+(?:a\s+|the\s+)?[\w$.,]+\s*(?:\w+\s*)?(?:budget|cap|limit))\b|\bwithin\s+(?:a\s+|the\s+)?[\w$.,]+\s+(?:token|tokens|usd|dollars?)?\s*(?:budget|cap|limit)\b)/i,
  'keep-api':
    /(?:(?:不要|別|别|不改|不動|不动|不變|不变|保持|保留|禁止修改|禁止改動|禁止改动|不得改)[^。！？.!?\n]{0,18}(?:接口|api|介面|界面|契约|契約|interface|endpoint|contract)|\b(?:do\s+not|don't|never|without)\s+(?:change|changing|modify|modifying|break|breaking)\s+(?:the\s+)?(?:existing\s+)?(?:public\s+)?(?:api|interfaces?|endpoints?|contracts?)\b|\bkeep\s+(?:the\s+)?(?:existing\s+)?(?:public\s+)?(?:api|interfaces?|endpoints?|contracts?)\b)/i,
}

const CONSTRAINT_CONFLICTS: Partial<Record<ConstraintId, readonly XqcMemeId[]>> = {
  'no-subagents': ['swarm', 'zerg', 'hivemind'],
  'budget-cap': ['evaporate'],
}

/** Detect explicit limits in Chinese or English. Returns stable IDs in a fixed order. */
export function detectConstraints(text: string): ConstraintId[] {
  return CONSTRAINT_IDS.filter((id) => CONSTRAINT_PATTERNS[id].test(text))
}

/** Split meme choices into the ones allowed under source constraints and the suppressed ones. */
export function suppressConflictingMemes(
  memes: readonly XqcMemeId[],
  constraints: readonly ConstraintId[],
): { allowed: XqcMemeId[]; suppressed: XqcMemeId[] } {
  const blocked = new Set<XqcMemeId>()
  for (const constraint of constraints) {
    for (const meme of CONSTRAINT_CONFLICTS[constraint] ?? []) blocked.add(meme)
  }
  const allowed: XqcMemeId[] = []
  const suppressed: XqcMemeId[] = []
  for (const meme of memes) {
    if (blocked.has(meme)) suppressed.push(meme)
    else allowed.push(meme)
  }
  return { allowed: [...new Set(allowed)], suppressed: [...new Set(suppressed)] }
}

/**
 * Resolve AI-mode memes under constraints. Explicit selections keep every allowed meme;
 * automatic selections take a compact set and never report suppressed choices the user did not pick.
 */
export function selectMemesForLlm(
  intensity: XqcifyIntensity,
  explicit: readonly XqcMemeId[] | undefined,
  constraints: readonly ConstraintId[],
): { memes: XqcMemeId[]; suppressed: XqcMemeId[]; warnings: RewriteWarning[] } {
  const validExplicit = [...new Set((explicit ?? []).filter(isMemeId))]
  const base = validExplicit.length > 0 ? validExplicit : [...INTENSITY_DEFAULT_MEMES[intensity]]
  const { allowed, suppressed } = suppressConflictingMemes(base, constraints)
  const memes = validExplicit.length > 0
    ? allowed
    : allowed.slice(0, intensity === 'cook' ? 1 : intensity === 'rage' ? 2 : 3)
  const visibleSuppressed = validExplicit.length > 0 ? suppressed : []
  return {
    memes,
    suppressed: visibleSuppressed,
    warnings: visibleSuppressed.length > 0
      ? [{ code: 'conflict-meme-suppressed', memes: visibleSuppressed }]
      : [],
  }
}

const CODE_SPAN_RE = /`[^`\n]+`/g
const URL_RE = /https?:\/\/[^\s<>"'，。！？；、]+/g
const PATH_RE = /(?:^|[\s(（[【])((?:\.{0,2}\/|~\/|[A-Za-z]:\\)[^\s，。！？；、"'`)\]）】]+|[A-Za-z0-9_.-]+(?:\/[A-Za-z0-9_.-]+)+)/g
const NUMBER_RE = /\b\d+(?:[.,]\d+)*(?:%|ms\b|fps\b|px\b|rem\b|em\b|kb\b|mb\b|gb\b|tb\b)?/gi

function cleanToken(token: string): string {
  return token.replace(/[.,;:!?]+$/g, '')
}

/**
 * Extract literals the rewrite must keep verbatim regardless of output language.
 * URLs and code/path tokens are excluded from the generic number pass to avoid noisy fragments.
 */
export function extractProtectedTokens(text: string): string[] {
  const found: string[] = []
  const covered: Array<[number, number]> = []

  const collect = (regex: RegExp): void => {
    for (const match of text.matchAll(regex)) {
      covered.push([match.index ?? 0, (match.index ?? 0) + match[0].length])
      const token = cleanToken(match[0] ?? '')
      if (token && !found.includes(token)) found.push(token)
    }
  }

  collect(CODE_SPAN_RE)
  collect(URL_RE)
  for (const match of text.matchAll(PATH_RE)) {
    const token = cleanToken(match[1] ?? '')
    const start = match.index ?? 0
    const end = start + match[0].length
    if (covered.some(([a, b]) => start < b && end > a)) continue
    covered.push([start, end])
    if (token && !found.includes(token)) found.push(token)
  }
  for (const match of text.matchAll(NUMBER_RE)) {
    const start = match.index ?? 0
    const end = start + match[0].length
    if (covered.some(([a, b]) => start < b && end > a)) continue
    const token = cleanToken(match[0])
    if (token && !found.includes(token)) found.push(token)
  }
  return found
}

/** Return a warning when an LLM rewrite dropped protected literals from the draft. */
export function checkPreservation(source: string, rewritten: string): RewriteWarning[] {
  const missing = extractProtectedTokens(source).filter((token) => !rewritten.includes(token))
  return missing.length > 0
    ? [{ code: 'protected-token-missing', tokens: missing.slice(0, 8) }]
    : []
}
