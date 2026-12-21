/**
 * Instant offline xQc-style prompt rewriter engine.
 *
 * Ports the span-protection, constraint preservation, quantity extraction,
 * and situational reactions of `xQcify-for-Codex` (MIT; see THIRD_PARTY_NOTICES.md), upgraded with:
 * - 3 Rage Intensity tiers (`cook` / `rage` / `hivemind`)
 * - All 10 iconic xQc prompt memes (auto-selected by tier or explicitly toggled)
 * - Anti-repeat phrase rotation so repeated clicks always produce a fresh take
 *
 * Zero network calls, zero token cost.
 * @module dsh-mega-xqc-prompt/local
 */

import { detectConstraints, suppressConflictingMemes } from './constraints.ts'
import { CHINESE_SCENES, type SceneRule } from './scenes.ts'
import type { ConstraintId, InputLanguage, RewriteWarning, XqcifyIntensity, XqcMemeId } from './types.ts'
import { INTENSITY_DEFAULT_MEMES, MEME_MAP, VOICE_CALM, VOICE_HOT } from './voice-data.ts'

const PROTECTED_SPANS =
  /`[^`]*`|“[^”]*”|「[^」]*」|『[^』]*』|《[^》]*》|"(?:\\.|[^"\\])*"|'[^'\n]*'|https?:\/\/[^\s，。！？；]+|(?:[a-zA-Z]:\\|\.{0,2}\/|\\\\)[^\s，。！？；]+|@[A-Za-z0-9_./\\-]+|\d+(?:[.,]\d+)+/g

const BOUNDARY_RE =
  /^(?:[\s，,。；.！!?？]*(?:另外|还有|但|然后|也|请|先|注意|暂时|目前|这次|千万|绝对|并且|并|一定|记得|and |please )?\s*){1,3}(?:不要|别(?!的)|不许|请勿|不得|不准|不能|不允许|无需|不用|不改|不动|不做|不加|禁止|仅限|保留|只读|只看|只给|只允许|只能|只分析|先别|do not\b|don't\b|never\b|only\b|keep\b|without\b)/i

const CLAUSES_RE = /[^，,。；;！？!?\n]+/g

const VERB_PREFIX_RE =
  /^(?:帮我|麻烦|想让你|请你|请|把|给我|能不能|我想要|我想|先|再|然后|顺便|一下|看看|试试|去|做一个|做个|一个|一份|这个|那个|优化|修复|调整|分析|检查|设计|开发|添加|增加|实现|改进|解决|生成|制作|创建|写|说明|解释|整理|研究|调查|排查|规划|重构|找出|改写|翻译|总结|帮忙|\s)+/

const QUANTITY_RE =
  /(?<![\w.])\d+(?:\.\d+)?\s*(?:ms\b|fps\b|秒钟?|分钟|小时|帧|毫秒|天|次|个|%|MB\b|GB\b)|[0-9]+\s*(?:秒钟?|分钟|小时|帧|毫秒|天|次|个|%|ms|fps)/i

const NEGATION_LOOKBEHIND_RE = /(?:禁止|不要|不用|不能|无需|不动|不改|别再|不需要|不许)[^，。]*$/

interface ClauseDetail {
  offset: number
  label: string
  phrase: string
  scene?: SceneRule
}

export interface LocalRewriteOptions {
  readonly intensity?: XqcifyIntensity
  readonly targetLanguage?: InputLanguage
  readonly memes?: readonly XqcMemeId[]
  readonly reroll?: number
}

export interface LocalRewriteResult {
  readonly rewritten: string
  readonly language: InputLanguage
  readonly intensity: XqcifyIntensity
  readonly appliedMemes: readonly XqcMemeId[]
  readonly constraints: readonly ConstraintId[]
  readonly warnings: readonly RewriteWarning[]
}

/** Detect whether the input is primarily Chinese or English (ignoring masked code/URLs). */
export function detectLanguage(raw: string): InputLanguage {
  const input = raw.trim()
  const mask = input.replace(PROTECTED_SPANS, (m) => '_'.repeat(m.length))
  if (/[\u3400-\u9fff]/.test(mask)) return 'zh'
  if (!/[a-zA-Z]/.test(mask) && /[\u3400-\u9fff]/.test(input)) return 'zh'
  return 'en'
}

function hashString(text: string): number {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function createPrng(seed: number): () => number {
  let state = seed >>> 0 || 0x9e3779b9
  return () => {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return (state >>> 0) / 0x100000000
  }
}

export class LocalXqcifyEngine {
  private readonly recentHashes: number[] = []
  private lastPhrases = new Set<string>()
  private thisRound = new Set<string>()
  private nextFloat: () => number = Math.random

  private pick(items: readonly string[]): string {
    const start = Math.floor(this.nextFloat() * items.length)
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < items.length; i++) {
        const phrase = items[(start + i) % items.length]!
        if ((pass === 0 && this.lastPhrases.has(phrase)) || this.thisRound.has(phrase)) {
          continue
        }
        this.thisRound.add(phrase)
        return phrase
      }
    }
    return items[start]!
  }

  private findCuts(mask: string, cn: boolean): number[] {
    const cuts: number[] = []
    let depth = 0
    let last = 0
    for (let i = 0; i < mask.length - 1; i++) {
      const c = mask[i]!
      if ('（([{【'.includes(c)) depth++
      if ('）)]}】'.includes(c) && depth > 0) depth--
      if (depth > 0) continue
      const nextChar = mask[i + 1]!
      const strong = '。！？；!?;'.includes(c) || (c === '.' && /\s/.test(nextChar))
      if (!strong && !'，,'.includes(c)) continue
      if (i - last < (cn ? 5 : 15) || mask.length - i < (cn ? 6 : 14)) continue
      if ('，。！？；,;!?'.includes(nextChar)) continue
      const before = mask.slice(last, i)
      if (
        !strong &&
        /(?:如果|假如|只有|除非|只要|一旦|当|因为|禁止|不能|不要|不得|不允许|例如|包括|\bif\b|\bunless\b|\bdo not\b)[^。！？；.!?;]*$/i.test(
          before,
        )
      ) {
        continue
      }
      cuts.push(i + 1)
      last = i + 1
    }
    return cuts
  }

  private extractLabel(clause: string, hitValue: string | undefined, cn: boolean): string {
    let part = clause.replace(/^[ ：:.。]+|[ ：:.。]+$/g, '')
    if (cn) {
      part = part.replace(VERB_PREFIX_RE, '')
      part = part.split(
        /(?:还是|找不到|打不开|不见了|太慢|有点|特别|怎么|为啥|为什么|的时候|之后|老是|经常|总是|突然|一直|非常|改成|变成|能不能|做成|一下|希望|[：:])/,
      )[0] ?? ''
    } else {
      part = part.replace(
        /^(?:please |fix |check |review |make |improve |optimize |the |can you )+/i,
        '',
      )
    }
    part = part.replace(/^(?:感觉|现在的|这个|那个|我觉得|的)+/, '')
    if (
      /^(?:为了|就像|能不能|我|为什么|如何)|[（）(){}]|(?:还是|一直|的|和|很|在|后|前|让|能|就)$/.test(
        part,
      )
    ) {
      part = ''
    }
    if (
      part.length >= 2 &&
      part.length <= (cn ? 16 : 32) &&
      !part.includes('__') &&
      (hitValue === undefined || part.includes(hitValue))
    ) {
      return part
    }
    if (hitValue !== undefined && !/[_（）(){}]/.test(hitValue)) {
      return hitValue
    }
    const word = part.match(cn ? /[\u3400-\u9fffA-Za-z0-9]{2,12}/ : /[A-Za-z][a-zA-Z-]{2,}/)
    return word ? word[0] : cn ? '刚才这件事' : 'this bit'
  }

  private analyze(
    mask: string,
    cn: boolean,
  ): { topics: ClauseDetail[]; limit?: string; number?: string } {
    const topics: ClauseDetail[] = []
    let limit: string | undefined
    let number: string | undefined
    const seen = new Set<SceneRule>()
    let fallback: ClauseDetail | undefined
    let skip = false

    for (const match of mask.matchAll(CLAUSES_RE)) {
      const c = match[0].trim()
      if (c.length === 0) continue
      const idx = match.index ?? 0

      if (BOUNDARY_RE.test(c)) {
        if (limit === undefined && !/__|[（）(){}]/.test(c) && c.length <= 32) {
          limit = c.replace(/\.+$/, '')
        }
        skip = true
        continue
      }
      if (skip && /^(?:以及|还有|或者|也不|更不|or |and )/i.test(c)) continue
      skip = false

      if (number === undefined && QUANTITY_RE.test(c) && !/[0-9]_[0-9]/.test(c)) {
        const qm = c.match(QUANTITY_RE)
        if (qm) number = qm[0]
      }
      if (fallback === undefined && c.length > 1 && !/^(?:如果|要是|假如|when |if )/i.test(c)) {
        fallback = { offset: idx, label: this.extractLabel(c, undefined, cn), phrase: c }
      }
      if (!cn || topics.length >= 4) continue

      for (const sc of CHINESE_SCENES) {
        const hit = c.match(sc.cue)
        if (!hit || hit.index === undefined) continue
        if (seen.has(sc)) break
        const prefix = c.slice(0, hit.index)
        if (NEGATION_LOOKBEHIND_RE.test(prefix)) continue
        topics.push({
          offset: idx + hit.index,
          label: this.extractLabel(c, hit[0], true),
          phrase: c,
          scene: sc,
        })
        seen.add(sc)
        break
      }
    }

    if (topics.length === 0) {
      topics.push(fallback ?? { offset: 0, label: cn ? '这个范围' : 'this scope', phrase: '' })
    }
    return { topics, limit, number }
  }

  private englishReaction(d: ClauseDetail, end: boolean): string {
    const s = d.phrase
    const who = d.label
    if (/load|speed|slow|performance|latency/i.test(s)) {
      return end
        ? "My hand's already on the next thing. Is the screen there with me, right then?"
        : 'I click, wait, start doubting the click, click again, and boom, both of them land. Bro, that little gap is brutal.'
    }
    if (/animation|button|click|layout|interface|ui\b/i.test(s)) {
      return end
        ? 'That moment my finger comes off the mouse, I want to know what just happened.'
        : 'Picture me clicking once. If I have to lean in like a referee watching a slow-motion replay to see what moved, dude, what are we doing?'
    }
    if (/bug|error|crash|disconnect|fail/i.test(s)) {
      return end
        ? "Where's the very first moment it goes sideways?"
        : 'I can already picture it working perfectly the second somebody comes over to look at it. Then I sit back down and bang, there it is again.'
    }
    if (/agent|swarm|parallel|subagent|concurrency|worker/i.test(s)) {
      return end
        ? 'Split every independent track and bring it back cleanly as one shippable result.'
        : "Why are we single-threading this when we can spawn the swarms? Chat, parallelize the whole pipeline right now."
    }
    return end
      ? this.pick([
          'If I put the two side by side, where would you point first?',
          'What jumps out when you actually get to that part?',
        ])
      : this.pick([
          `Imagine I read a whole page about ${who} and I'm still sitting here going, okay, but what happens when I actually get to that bit?`,
          `I'm picturing ${who} right now. You could give me the world's prettiest explanation and I'd still be pointing at the same spot going, dude, right here.`,
        ])
  }

  private situation(clause: string): string | undefined {
    if (
      /__|[（）(){}]|不要|禁止|不许|别让|请勿|不希望|避免|防止|不得|不能|希望|应该|只要|如果|假如|就能/.test(
        clause,
      )
    ) {
      return undefined
    }
    const symptom = clause.match(
      /^(?:现在|每次|为什么|怎么|我|只要我)*(.{2,18}?)(?:的时候|之后|以后|后|时|就)(?:就会|就|会|直接|突然|老是|总是)?(.{0,13}?(?:消失|不见|卡住|没反应|闪退|崩溃|跳回|清空|变空|报错|丢失|失效|错位|重置|黑屏|打滑|穿模|白屏|掉线|断开|断连).{0,6})$/,
    )
    if (symptom) {
      const cause = symptom[1]!
      const effect = symptom[2]!
      return this.pick([
        `你给我把刚才那一下倒回去看，前一秒还好好的，${cause}，啪，${effect}。就中间那一帧，到底谁动了手脚啊，bro？`,
        `我跟你演一遍啊，第一步，${cause}。第二步？没有第二步了，${effect}。Chat，我这操作有这么大威力吗？`,
        `我就想看清楚「${cause}」和「${effect}」中间那一小段。左边进来的是这个，右边怎么给我吐出来这么个玩意儿？`,
      ])
    }
    const change = clause.match(/(?:把|将)(.{1,18}?)(改成|换成|改为|替换成|调整为|变成)(.{1,18})$/)
    if (change) {
      const a = change[1]!
      const b = change[3]!
      return this.pick([
        `你把「${a}」跟「${b}」在脑子里切一下，来回切，bang，bang。我说的就是切过去那一瞬间的差别。`,
        `左边是「${a}」，右边是「${b}」，我手指头现在指着右边啊，bro。你要是转一圈回来又给我左边那个，我真的会笑。`,
      ])
    }
    return undefined
  }

  private reaction(d: ClauseDetail, cn: boolean, end: boolean): string {
    if (!cn) return this.englishReaction(d, end)
    if (end && !d.scene && /(?:把|将).{1,18}?(改成|换成|改为|替换成|调整为|变成).{1,18}$/.test(d.phrase)) {
      return this.pick(['前后对上了，就这意思。', '这下你知道我要的是哪一个了吧，chat？', '就这个区别，right？'])
    }
    if (!end) {
      const spec = this.situation(d.phrase)
      if (spec !== undefined && (!d.scene || this.nextFloat() >= 0.25)) return spec
    }
    if (d.phrase.length === 0) {
      return this.pick([
        '我都能想象那家伙把袖子一卷，准备顺手把隔壁几个活儿也包了。Bro，咱画的线就在这儿。',
        '我最怕你说一句收到，然后兴冲冲地多干了半天，回来跟我说还附赠一堆惊喜。我哪儿敢拆这个盲盒啊，chat。',
      ])
    }
    if (d.scene) {
      const line = this.pick(end ? d.scene.callbacks : d.scene.reactions).replaceAll('$', d.label)
      if (end) return line
      if (/为什么|怎么回事|排查|分析原因/.test(d.phrase) && this.nextFloat() < 0.5) {
        return (
          this.pick(['我想知道它是怎么走到这一步的，bro。', '等会儿，倒回去想一下啊。', '把刚出问题那一刻定格，right？']) +
          line
        )
      }
      return line
    }
    const w = d.label
    if (end) {
      return this.pick([
        `我说的就是「${w}」，你站我这个位置想一下，最先会在意哪一块？`,
        `要是拿手指给我指一下，哪儿最能看出来「${w}」这件事有没有说到点上？`,
        `就「${w}」这一点，你把自己换到我要用它的那一刻，感觉就完全不一样了。`,
      ])
    }
    if (/怎么|为啥|为什么|如何|解释|区别/.test(d.phrase)) {
      return this.pick([
        `就拿「${w}」来说，我要是听完一长串术语，转头遇到原来那个问题还得再问一遍，bro，那刚才我是听了个什么？`,
        `你就想象我把「${w}」写在白板上，我卡住的刚好就是中间那一下，前面还听得懂，啪，怎么一下就到结论了？`,
      ])
    }
    return this.pick([
      `就「${w}」这个事，我要是拿给隔壁那家伙看，他一通点头。好，我问他刚才哪儿最关键，他开始从头念标题了。Bro，标题我自己写的啊。`,
      `你想想看，我专门跑过来问你「${w}」，结果你从宇宙大爆炸给我讲起。兄弟，快进，快进，就跳到我指的这一段。`,
    ])
  }

  private resolveMemes(
    intensity: XqcifyIntensity,
    constraints: readonly ConstraintId[],
    explicit?: readonly XqcMemeId[],
  ): { memes: XqcMemeId[]; warnings: RewriteWarning[] } {
    const validExplicit = [...new Set((explicit ?? []).filter((id) => Boolean(MEME_MAP[id])))]
    if (validExplicit.length > 0) {
      const { allowed, suppressed } = suppressConflictingMemes(validExplicit, constraints)
      return {
        memes: allowed,
        warnings: suppressed.length > 0
          ? [{ code: 'conflict-meme-suppressed', memes: suppressed }]
          : [],
      }
    }
    const { allowed: pool } = suppressConflictingMemes(INTENSITY_DEFAULT_MEMES[intensity], constraints)
    const count = intensity === 'cook' ? 1 : intensity === 'rage' ? 2 : 3
    const picked: XqcMemeId[] = []
    if (pool.length === 0) return { memes: picked, warnings: [] }
    const start = Math.floor(this.nextFloat() * pool.length)
    for (let i = 0; i < pool.length && picked.length < count; i++) {
      picked.push(pool[(start + i) % pool.length]!)
    }
    return { memes: picked, warnings: [] }
  }

  private renderOnce(
    input: string,
    mask: string,
    cn: boolean,
    cuts: number[],
    intensity: XqcifyIntensity,
    appliedMemes: readonly XqcMemeId[],
  ): string {
    const { topics, limit, number } = this.analyze(mask, cn)
    const main = topics[0]!
    const out: string[] = []

    const opener = intensity === 'cook' ? this.pick(VOICE_CALM) : this.pick(VOICE_HOT)
    if (cn && /(?:把|将).{1,18}?(改成|换成|改为|替换成|调整为|变成)/.test(main.phrase)) {
      out.push(
        this.pick([
          `${opener}，眼睛看这儿，`,
          '等一下，chat，看我指的这两个东西啊。',
          'Yo，我要改的地方就在这儿，',
          'Bro，先把这俩分清楚，',
        ]),
      )
    } else if (cn && main.phrase.length === 0) {
      out.push(this.pick(['Okay，先把边界划清楚，', 'Chat，听好啊，', 'Bro，手先别那么快，']))
    } else if (cn) {
      out.push(
        this.pick([
          `${opener}，咱就说「${main.label}」这块啊，`,
          `Bro，等会儿，咱把「${main.label}」拿出来单说啊。`,
          `${opener}，Chat，你们跟我想一下这个画面啊，`,
          `Yo，lock in，我要讲的就是「${main.label}」这块。`,
        ]),
      )
    } else {
      out.push(
        this.pick([
          `${opener}. `,
          'Bro, lock in. ',
          'Chat, picture this. ',
          'Okay, listen to me very carefully. ',
        ]),
      )
    }

    let pos = 0
    for (let i = 0; i < topics.length; i++) {
      const d = topics[i]!
      let cut = cuts.find((x) => x > d.offset && x > pos) ?? 0
      const nextTopic = topics[i + 1]
      if (nextTopic !== undefined && cut > nextTopic.offset) cut = 0
      if (cut <= 0 || !d.scene || !cn) cut = input.length

      out.push(input.slice(pos, cut))
      pos = cut
      if (!/[，,。！？.!?…；;]$/.test(input.slice(Math.max(0, cut - 1), cut))) {
        out.push(cn ? '。' : '.')
      }
      if (!cn) out.push(' ')
      out.push(this.reaction(d, cn, false))
      if (pos === input.length) break

      const next = mask.slice(pos, Math.min(pos + 60, mask.length))
      if (BOUNDARY_RE.test(next)) {
        out.push(this.pick(['哦对，这句别漏了，', '还有，听清楚啊，', '先说好啊，', '但是，hold on，']))
      } else if (
        !/^\s*(?:能不能|可以|同时|还有|另外|顺便|然后|再|但是|所以|也|而且|让|就像|这样|因为|为了)/.test(
          next,
        )
      ) {
        out.push(this.pick(['对了，', 'Okay，还有，', '然后啊，', '']))
      }
    }

    if (pos < input.length) {
      out.push(input.slice(pos))
      if (!/[。！？.!?…]$/.test(input)) out.push(cn ? '。' : '.')
    }

    if (number !== undefined && cn) {
      out.push(
        this.pick([
          `你看，刚才那个「${number}」，我说的就是这个数，别给我听成一个模模糊糊的差不多啊。`,
          `等下，${number}，对，我刚才特地把这个数拎出来讲的，bro。`,
        ]),
      )
    }

    if (cn && limit !== undefined) {
      if (/不要改|不改|别改|不动|禁止修改|保持|不许改|保留/.test(limit) && /接口|API/i.test(limit)) {
        out.push(
          this.pick([
            `重点是「${limit}」。里头厨师怎么颠锅我不管，外面点菜的人可还拿着原来那份菜单啊。`,
            '还有，接口那条我可记着呢。前面刚 cook 完，回头发现所有调用它的家伙都站门口拿着旧钥匙进不去了，那就搞笑了。',
          ]),
        )
      } else if (/只读|只分析|不要改|不改|只看|别改/.test(limit)) {
        out.push(
          this.pick([
            `听清楚啊，「${limit}」。现在你是坐在解说席上跟我看回放的，别一激动自己冲下场了。`,
            `「${limit}」，我问你哪根管子漏水，你别等我回来连厨房都拆了，bro。`,
          ]),
        )
      } else {
        out.push(
          this.pick([
            `刚才那句「${limit}」，对，那句也算数，别一进 cook 模式把它忘了。`,
            `就按我说的来，尤其是「${limit}」。我可太知道你们一上头能顺手多干多少事了，bro。`,
          ]),
        )
      }
    } else if (cn) {
      out.push(this.reaction(main, true, true))
    } else {
      out.push(' ' + this.reaction(main, false, true))
    }

    // Weave in the selected xQc memes (the 10 community classics)
    if (appliedMemes.length > 0) {
      const memeLines = appliedMemes.map((id) => {
        const def = MEME_MAP[id]
        return this.pick(cn ? def.zhDirectives : def.enDirectives)
      })
      out.push('\n\n' + memeLines.join(cn ? ' ' : ' '))
    }

    out.push(
      cn
        ? this.pick([' Lock in.', ' Mega cooking，开干！', ' Absolute cinema，冲！', ' You know what I mean?'])
        : this.pick([' Lock in.', ' Mega cooking, let it cook.', ' Absolute cinema.', ' You know what I mean?']),
    )

    return out.join('')
  }

  /** Rewrite raw text locally with anti-repeat rotation. */
  rewrite(raw: string, options: LocalRewriteOptions = {}): LocalRewriteResult {
    const trimmed = raw.trim()
    if (trimmed.length === 0) {
      throw new Error('dsh-xqcify: input text is empty')
    }

    const input = trimmed.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]+/g, ' ')
    const mask = input.replace(PROTECTED_SPANS, (m) => '_'.repeat(m.length))
    const language: InputLanguage = options.targetLanguage ?? 'en'
    const cn = language === 'zh'
    const intensity: XqcifyIntensity = options.intensity ?? 'rage'
    const cuts = this.findCuts(mask, cn)
    const constraints = detectConstraints(input)

    if (options.reroll !== undefined) {
      this.nextFloat = createPrng(hashString(input) ^ Math.imul(options.reroll + 1, 0x85ebca6b))
    } else {
      this.nextFloat = Math.random
    }

    let output = ''
    let appliedMemes: XqcMemeId[] = []
    let warnings: RewriteWarning[] = []
    let tries = 0
    do {
      this.thisRound.clear()
      const selected = this.resolveMemes(intensity, constraints, options.memes)
      appliedMemes = selected.memes
      warnings = selected.warnings
      output = this.renderOnce(input, mask, cn, cuts, intensity, appliedMemes)
      tries++
    } while (this.recentHashes.includes(hashString(output)) && tries < 8)

    this.lastPhrases = new Set(this.thisRound)
    this.recentHashes.push(hashString(output))
    if (this.recentHashes.length > 6) this.recentHashes.shift()

    return { rewritten: output, language, intensity, appliedMemes, constraints, warnings }
  }
}

const defaultEngine = new LocalXqcifyEngine()

/** Convenience stateless-feeling wrapper using the shared anti-repeat instance. */
export function rewriteLocal(raw: string, options: LocalRewriteOptions = {}): LocalRewriteResult {
  return defaultEngine.rewrite(raw, options)
}
