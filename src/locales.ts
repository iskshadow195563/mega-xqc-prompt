/**
 * Client-side copy for `MEGA xQc Prompt`.
 * The `zh` dictionary uses Traditional Chinese; `en` is the complete fallback.
 */

export const zh = {
  'button.local': '⚡ 快捷改寫',
  'button.reroll': '⚡ 換一版',
  'button.llm': '✨ AI 改寫',
  'button.loading': '改寫中…',
  'button.restore': '↩ 還原原文',
  'button.memes': '指定梗',
  'button.empty': '請先在輸入框輸入提示詞',
  'button.fallback': '改用快捷改寫',

  'lang.en': 'EN',
  'lang.zh': '中文',

  'intensity.cook': '輕度',
  'intensity.rage': '中度',
  'intensity.hivemind': '重度',

  'meme.swarm': '開蜂群 (Swarm)',
  'meme.mega_cook': '全力輸出 (Mega cook)',
  'meme.zerg': '蟲海爆兵 (Zerg)',
  'meme.rage': '咆哮催辦 (Rage)',
  'meme.evaporate': '不計成本 (Evaporate)',
  'meme.promote': '提拔主管 (Promote)',
  'meme.fired': '幹不好就開除 (Fired)',
  'meme.test_you': '服從性測試 (I lied)',
  'meme.no_slop': '拒絕水貨 (No Slop)',
  'meme.hivemind': '蜂巢協同 (Hivemind)',

  'memes.hint': '不選則按強度自動搭配；點選可指定要加入的梗。原文的明確限制優先於梗。',
  'memes.clear': '清空已選',

  'constraint.no-subagents': '禁止子代理',
  'constraint.read-only': '唯讀／只分析',
  'constraint.no-commit': '不提交／不推送',
  'constraint.no-network': '不聯網／不安裝',
  'constraint.budget-cap': '成本或 Token 上限',
  'constraint.keep-api': '保留既有 API',

  'warning.conflict': '已略過與原文限制衝突的梗：{memes}',
  'warning.protected': 'AI 結果缺少原文片段：{tokens}',

  'hint.localLanguage': '快捷模式不翻譯：EN 會保留原文並加上英文直播語氣；要完整英文請用 AI 改寫。',
  'notice.localApplied': '已套用快捷改寫；可用「還原原文」取回原稿。',
  'notice.restored': '已還原原文。',
  'notice.replaced': '已把 AI 改寫結果套用到輸入框。',

  'dialog.title': 'AI 改寫預覽',
  'dialog.original': '原文',
  'dialog.rewritten': '改寫後',
  'dialog.replace': '替換到輸入框',
  'dialog.reroll': '重新生成',
  'dialog.close': '關閉',
  'dialog.confirmOverwrite': '確認覆蓋目前草稿',
  'dialog.overwriteHint': '等待期間輸入框已被修改。直接替換會覆蓋目前內容；也可以先用目前草稿重新生成。',
  'dialog.regenerateCurrent': '用目前草稿重新生成',
  'dialog.constraints': '保留的原文限制',
  'dialog.error': '改寫失敗：{message}',

  'aria.outputLanguage': '輸出語氣語言',
  'aria.intensity': '改寫強度',
  'aria.closeDialog': '關閉改寫預覽',
  'aria.dialog': 'AI 改寫預覽對話框',
  'aria.working': '正在改寫，請稍候',
  'aria.memes': '指定梗選擇',

  'error.llmUnavailable': '目前 DSH 沒有可用的 LLM 服務，請改用快捷改寫。',
  'error.noModel': '尚未選定預設模型；請先在 DSH 選擇模型，或改用快捷改寫。',
  'error.busy': '已有另一個 AI 改寫正在執行，請稍後再試。',
  'error.timeout': 'AI 改寫逾時，原稿沒有被替換。',
  'error.truncated': 'AI 回應碰到 Token 上限，內容不完整，因此不會當成完成品。',
  'error.empty': 'AI 沒有回傳任何文字，請重新生成或改用快捷改寫。',
  'error.incomplete': 'AI 回應不完整，請重新生成。',
  'error.failed': 'AI 改寫失敗，請重新生成或改用快捷改寫。',
  'error.tooLong': '提示詞太長，已超過此插件的輸入上限。',
  'error.invalid': '改寫請求格式不正確。',
  'error.network': '無法連線到 DSH 的改寫端點。',
} as const

export type XqcifyLocaleKey = keyof typeof zh

export const en: Record<XqcifyLocaleKey, string> = {
  'button.local': '⚡ Quick rewrite',
  'button.reroll': '⚡ Reroll',
  'button.llm': '✨ AI rewrite',
  'button.loading': 'Rewriting…',
  'button.restore': '↩ Restore original',
  'button.memes': 'Memes',
  'button.empty': 'Enter a prompt draft first',
  'button.fallback': 'Use quick rewrite',

  'lang.en': 'EN',
  'lang.zh': '中文',

  'intensity.cook': 'Mild',
  'intensity.rage': 'Medium',
  'intensity.hivemind': 'Heavy',

  'meme.swarm': 'Spawn swarms',
  'meme.mega_cook': 'Mega cook',
  'meme.zerg': 'Zerg it',
  'meme.rage': 'Rage-prompt',
  'meme.evaporate': 'Evaporate tokens',
  'meme.promote': 'Promote to boss',
  'meme.fired': 'Fired',
  'meme.test_you': 'I lied to test you',
  'meme.no_slop': 'No slop',
  'meme.hivemind': 'Project Hivemind',

  'memes.hint': 'Leave empty to pick by intensity, or choose specific memes. Explicit limits in the draft override memes.',
  'memes.clear': 'Clear',

  'constraint.no-subagents': 'No subagents',
  'constraint.read-only': 'Read-only / analysis only',
  'constraint.no-commit': 'No commit / push',
  'constraint.no-network': 'No network / installs',
  'constraint.budget-cap': 'Cost or token cap',
  'constraint.keep-api': 'Keep existing API',

  'warning.conflict': 'Skipped memes that conflict with source limits: {memes}',
  'warning.protected': 'AI result is missing source fragments: {tokens}',

  'hint.localLanguage': 'Quick mode does not translate: EN keeps your wording and adds English streamer voice. Use AI rewrite for full English.',
  'notice.localApplied': 'Quick rewrite applied. Use Restore original to get your draft back.',
  'notice.restored': 'Original restored.',
  'notice.replaced': 'AI rewrite applied to the composer.',

  'dialog.title': 'AI rewrite preview',
  'dialog.original': 'Original',
  'dialog.rewritten': 'Rewritten',
  'dialog.replace': 'Replace composer',
  'dialog.reroll': 'Regenerate',
  'dialog.close': 'Close',
  'dialog.confirmOverwrite': 'Confirm overwrite',
  'dialog.overwriteHint': 'The composer changed while this preview was open. Replacing will overwrite the current draft; you can regenerate from the current draft first.',
  'dialog.regenerateCurrent': 'Regenerate from current draft',
  'dialog.constraints': 'Preserved source limits',
  'dialog.error': 'Rewrite failed: {message}',

  'aria.outputLanguage': 'Output voice language',
  'aria.intensity': 'Rewrite intensity',
  'aria.closeDialog': 'Close rewrite preview',
  'aria.dialog': 'AI rewrite preview dialog',
  'aria.working': 'Rewriting, please wait',
  'aria.memes': 'Meme selection',

  'error.llmUnavailable': 'No DSH LLM service is available right now. Try quick rewrite instead.',
  'error.noModel': 'No default model is selected. Choose a model in DSH or use quick rewrite.',
  'error.busy': 'Another AI rewrite is already running. Try again shortly.',
  'error.timeout': 'The AI rewrite timed out. Your draft was not replaced.',
  'error.truncated': 'The AI response hit the token limit and is incomplete, so it was not accepted.',
  'error.empty': 'The AI returned no text. Regenerate or use quick rewrite.',
  'error.incomplete': 'The AI response was incomplete. Regenerate to try again.',
  'error.failed': 'The AI rewrite failed. Regenerate or use quick rewrite.',
  'error.tooLong': 'This prompt exceeds the input limit of this plugin.',
  'error.invalid': 'The rewrite request was not valid.',
  'error.network': 'Could not reach the DSH rewrite endpoint.',
}
