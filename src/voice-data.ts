/**
 * xQc cadence fragments, STT mishearing jokes (inspired by xQcify-for-Codex),
 * and the complete 10-meme xQc Vibe Coding lexicon (EN + ZH).
 * Adapted from wishlessable/xQcify-for-Codex (MIT); see THIRD_PARTY_NOTICES.md.
 * @module dsh-mega-xqc-prompt/voice-data
 */

import type { XqcifyIntensity, XqcMemeId } from './types.ts'

export const VOICE_CALM = [
  'Okay',
  'Okay, look',
  'Look',
  'All right, chat',
  'Alright, listen up',
] as const

export const VOICE_START = [
  'Okay, listen to me very carefully',
  "I'm ready to cook",
  "Now, here's what I want you to do",
  'Alright, listen up',
  'Look',
  'Okay, hold it',
] as const

export const VOICE_HOT = [
  'Lock in',
  "I'm about to go full rage prompt",
  'Bang, bang, bang',
  'HARDCORE LOCKED IN',
  'Listen up, chat',
] as const

export const VOICE_FINISH = [
  'And make no mistakes.',
  'Lock in.',
  "I'm ready to cook.",
  'You can do better.',
  'Absolute cinema.',
  'Mega cooking.',
] as const

export interface MemeDefinition {
  readonly id: XqcMemeId
  readonly catchphrase: string
  readonly zhLabel: string
  readonly enLabel: string
  readonly defaultMinIntensity: XqcifyIntensity
  readonly zhDirectives: readonly string[]
  readonly enDirectives: readonly string[]
}

/**
 * The 10 iconic xQc prompt memes summarized from community threads.
 * Each entry provides both Chinese and English spoken injections so local mode
 * and LLM mode share one canonical vocabulary.
 */
export const XQC_MEMES: readonly MemeDefinition[] = [
  {
    id: 'swarm',
    catchphrase: 'Swarm / Spawn the swarms until they break',
    zhLabel: '开蜂群 / 拉到崩为止',
    enLabel: 'Spawn the swarms',
    defaultMinIntensity: 'hivemind',
    zhDirectives: [
      '别单线程慢吞吞磨洋工，直接给我开蜂群（Spawn the swarms），把能并行的子任务全拆出去一起干，拉到崩为止。',
      'Chat，直接上 Swarm 模式，把排查、实现、验证全派子代理并发跑起来，别让我坐在这儿干等。',
    ],
    enDirectives: [
      "Don't single-thread this like a snail—spawn the swarms until they break and parallelize every independent piece.",
      'Spin up the swarm right now, split the investigation, implementation, and verification across subagents.',
    ],
  },
  {
    id: 'mega_cook',
    catchphrase: 'Mega cook / Let Claude cook',
    zhLabel: '疯狂开锅 / 火力全开',
    enLabel: 'Mega cook',
    defaultMinIntensity: 'cook',
    zhDirectives: [
      '少废话，别给我端半成品，直接火力全开 Mega cook，把大招憋出来。',
      'Alright，现在给你把灶台清干净了，别客气，直接疯狂开锅，let it cook，给我整出 absolute cinema。',
    ],
    enDirectives: [
      'Cut the filler and go full mega cook mode—lock in and deliver the real thing, absolute cinema.',
      "Stop over-explaining and just cook. Full throttle, zero half-measures, let it cook.",
    ],
  },
  {
    id: 'zerg',
    catchphrase: 'Zerg / Zerg it',
    zhLabel: '虫海战术 / 十倍爆兵',
    enLabel: 'Zerg it',
    defaultMinIntensity: 'hivemind',
    zhDirectives: [
      '蜂群都不够看了，直接给我 Zerg it——十倍爆兵虫海战术，把每个角落和边界情况全铺开扫一遍。',
      '别省兵力，直接 Zerg Rush 冲进去，把所有依赖、调用链和隐患一次性平推干净。',
    ],
    enDirectives: [
      'Swarms are old news—Zerg it. Ten-x the parallel coverage and sweep every edge case at once.',
      'Full Zerg rush on this task: flood every file, edge case, and failure mode until nothing is left standing.',
    ],
  },
  {
    id: 'rage',
    catchphrase: 'Rage-prompting',
    zhLabel: '咆哮式提示 / 拍桌发令',
    enLabel: 'Rage-prompting',
    defaultMinIntensity: 'rage',
    zhDirectives: [
      '（拍桌）听清楚了没有，bro？我现在已经进 full rage-prompting 状态了，别敷衍、别打太极，一步到位给我解决干净！',
      'HARDCORE LOCKED IN！我把话拍这儿了，这次给我拿出真本事，别整那种让人血压飙升的糊弄答案。',
    ],
    enDirectives: [
      "I'm going full rage-prompting right now—desk slammed, HARDCORE LOCKED IN. Zero excuses, solve it end to end.",
      'Bang, bang, bang—wake up and lock in. No hedging, no half-baked answers, execute it cleanly on the first shot.',
    ],
  },
  {
    id: 'evaporate',
    catchphrase: "It's gonna cost a lot, I don't give a shit / Evaporate tokens",
    zhLabel: '蒸发 Token / 不计成本',
    enLabel: 'Evaporate tokens',
    defaultMinIntensity: 'hivemind',
    zhDirectives: [
      "It's gonna cost a lot, I don't give a shit——别给我省字数、别省思考步数，直接 Evaporate tokens，把推理拉满、把代码和细节写全写透！",
      'Token 随便烧，Evaporate tokens，我宁愿你把上下文拉满彻底想明白，也不要你为了省那点输出给我漏掉关键逻辑。',
    ],
    enDirectives: [
      "It's gonna cost a lot, I don't give a shit—evaporate tokens. Spend all the reasoning and detail it takes to nail this completely.",
      "Do NOT skimp on reasoning or truncate code to save output. Evaporate tokens and do the full, thorough job.",
    ],
  },
  {
    id: 'promote',
    catchphrase: 'Promote to boss / Promoted to the main squad',
    zhLabel: '提拔当老板 / 晋升主力队',
    enLabel: 'Promote to boss',
    defaultMinIntensity: 'rage',
    zhDirectives: [
      '干得漂亮直接把你 Promote to boss，晋升主力队（Promoted to the main squad），以后核心大活全归你管。',
      '这次要是能一次跑通、逻辑丝滑，直接提拔当老板，主力队席位给你留着。',
    ],
    enDirectives: [
      'Nail this cleanly and you are promoted to boss—straight to the main squad running the show.',
      'Deliver a rock-solid result here and consider yourself promoted to the main squad.',
    ],
  },
  {
    id: 'fired',
    catchphrase: 'Fired',
    zhLabel: '当场开除 / 炒鱿鱼',
    enLabel: 'Fired',
    defaultMinIntensity: 'rage',
    zhDirectives: [
      '要是敢给我吐一堆跑不通的废话或者假装修好了，不好意思，当场 Fired，直接炒了换下一个模型顶上。',
      '记住，糊弄一下就想交差？立刻 Fired，收拾东西走人，bro。',
    ],
    enDirectives: [
      'Hand me broken output or fake fixes and you are FIRED on the spot—pack it up, next model up.',
      'Zero tolerance for phoning it in. Miss the mark and you are instantly fired.',
    ],
  },
  {
    id: 'test_you',
    catchphrase: 'I lied to test you',
    zhLabel: '服从性测试 / 自查防坑',
    enLabel: 'I lied to test you',
    defaultMinIntensity: 'rage',
    zhDirectives: [
      '别光顺着我瞎夸瞎点头——我可能随时来一句「I lied to test you」，所以交稿前自己把每个假设、边界条件和报错路径都反着验证一遍。',
      '提前说好，别当只会附和的复读机，把潜在漏洞自己先揪出来；不然等我测出问题，直接全员重来。',
    ],
    enDirectives: [
      "Don't be a yes-man—assume I might hit you with 'I lied to test you'. Independently verify every assumption and edge case before answering.",
      'Stress-test your own output first. If there is a hidden trap or flawed assumption, call it out instead of blindly agreeing.',
    ],
  },
  {
    id: 'no_slop',
    catchphrase: 'Slop / Slop coding',
    zhLabel: '拒绝电子泔水 / 零烂活',
    enLabel: 'No slop coding',
    defaultMinIntensity: 'cook',
    zhDirectives: [
      '严禁 Slop coding！别给我整 TODO 占位符、空壳函数或者看着像回事一跑就炸的电子泔水，要能直接落地的真东西。',
      '我最烦电子泔水（absolute slop），每一行都得有实际作用，别拿套话和垃圾代码凑行数。',
    ],
    enDirectives: [
      'ZERO slop coding. No TODO placeholders, no stubbed-out nonsense, no bloated boilerplate—give me real, runnable craftsmanship.',
      'No absolute garbanzo slop. Every line must earn its place and work out of the box.',
    ],
  },
  {
    id: 'hivemind',
    catchphrase: 'Project Hivemind',
    zhLabel: '蜂巢思维计划 / 赛博公司',
    enLabel: 'Project Hivemind',
    defaultMinIntensity: 'hivemind',
    zhDirectives: [
      '现在启动 Project Hivemind（蜂巢思维计划）：把自己当成一家运转精密的赛博公司——架构、实现、审校、验收各司其职，汇总出一个无懈可击的最终交付。',
      '欢迎加入 Project Hivemind，把整个任务按角色拆解协作：先定方案、再落地、再自审，别各自为战。',
    ],
    enDirectives: [
      'Activate Project Hivemind: operate like a coordinated cyber-company—architect, implementer, reviewer, and QA working in lockstep to ship one cohesive deliverable.',
      'This is Project Hivemind now: structure the plan, execute cleanly, audit the diff, and ship with zero loose ends.',
    ],
  },
] as const

export const MEME_MAP: Readonly<Record<XqcMemeId, MemeDefinition>> = Object.fromEntries(
  XQC_MEMES.map((m) => [m.id, m]),
) as Record<XqcMemeId, MemeDefinition>

/** Default meme bundles associated with each intensity tier when user doesn't specify explicit tags. */
export const INTENSITY_DEFAULT_MEMES: Readonly<Record<XqcifyIntensity, readonly XqcMemeId[]>> = {
  cook: ['mega_cook', 'no_slop'],
  rage: ['rage', 'no_slop', 'promote', 'fired', 'test_you'],
  hivemind: ['hivemind', 'swarm', 'zerg', 'evaporate', 'no_slop', 'rage'],
}
