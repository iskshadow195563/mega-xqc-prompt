/**
 * Client entry for `MEGA xQc Prompt` (DSH 0.3.x).
 * Mounted on `conversation.input.dock`, so the toolbar is available in new and
 * existing sessions. The bundle registers a lazy factory with the package id.
 */

import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { en, zh, type XqcifyLocaleKey } from './locales.ts'
import {
  INPUT_LANGUAGES,
  XQCIFY_INTENSITIES,
  XQC_MEME_IDS,
  type ConstraintId,
  type InputLanguage,
  type RewriteApiResponse,
  type RewriteWarning,
  type XqcifyIntensity,
  type XqcifyRequest,
  type XqcifyValue,
  type XqcMemeId,
} from './types.ts'

const REWRITE_URL = '/mega-xqc/api/rewrite'

const STYLE_CSS = `
.mxp-wrapper {
  width: 100%;
  max-width: 860px;
  margin: 0 auto;
  box-sizing: border-box;
  padding: 0 16px 8px;
  color: var(--dsw-alias-label-primary);
}
.mxp-dock {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
}
.mxp-btn, .mxp-btn-primary, .mxp-btn-active, .mxp-chip, .mxp-chip-active,
.mxp-seg-btn, .mxp-seg-active, .mxp-fallback, .mxp-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  background: transparent;
  font: inherit;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.mxp-btn, .mxp-btn-primary, .mxp-btn-active {
  padding: 4px 11px;
  font-size: 12.5px;
  line-height: 18px;
}
.mxp-btn-primary {
  border-color: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.mxp-btn-active, .mxp-chip-active, .mxp-seg-active {
  border-color: var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.mxp-btn:hover:not(:disabled), .mxp-btn-primary:hover:not(:disabled),
.mxp-btn-active:hover:not(:disabled), .mxp-chip:hover:not(:disabled),
.mxp-seg-btn:hover:not(:disabled), .mxp-fallback:hover:not(:disabled),
.mxp-icon-btn:hover:not(:disabled) {
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
}
.mxp-btn:focus-visible, .mxp-btn-primary:focus-visible, .mxp-btn-active:focus-visible,
.mxp-chip:focus-visible, .mxp-chip-active:focus-visible, .mxp-seg-btn:focus-visible,
.mxp-seg-active:focus-visible, .mxp-fallback:focus-visible, .mxp-icon-btn:focus-visible,
.mxp-cancel:focus-visible, .mxp-replace:focus-visible, .mxp-close:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}
.mxp-btn:disabled, .mxp-btn-primary:disabled, .mxp-btn-active:disabled,
.mxp-chip:disabled, .mxp-chip-active:disabled, .mxp-seg-btn:disabled,
.mxp-seg-active:disabled, .mxp-fallback:disabled, .mxp-icon-btn:disabled {
  opacity: 0.55;
  cursor: default;
}
.mxp-seg {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  overflow: hidden;
}
.mxp-seg-btn, .mxp-seg-active {
  border: none;
  border-radius: 0;
  padding: 4px 9px;
  font-size: 12px;
  line-height: 18px;
}
.mxp-seg-btn + .mxp-seg-btn, .mxp-seg-btn + .mxp-seg-active,
.mxp-seg-active + .mxp-seg-btn, .mxp-seg-active + .mxp-seg-active {
  border-left: 1px solid var(--dsw-alias-border-l1);
}
.mxp-notice, .mxp-hint, .mxp-warning {
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.mxp-hint { margin-top: 6px; text-align: center; }
.mxp-warning { color: var(--dsw-alias-state-warn-primary); }
.mxp-error {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-state-error-primary);
}
.mxp-fallback {
  padding: 2px 8px;
  font-size: 11.5px;
}
.mxp-spinner {
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: mxp-spin 0.8s linear infinite;
}
@keyframes mxp-spin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) {
  .mxp-spinner { animation: none; }
}
.mxp-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
.mxp-meme-panel {
  margin-top: 8px;
  padding: 10px 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-2);
}
.mxp-meme-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}
.mxp-meme-hint {
  font-size: 11.5px;
  line-height: 17px;
  color: var(--dsw-alias-label-secondary);
}
.mxp-meme-clear {
  flex: none;
  border: none;
  border-radius: 6px;
  padding: 2px 5px;
  background: transparent;
  font: inherit;
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.mxp-meme-clear:disabled { opacity: 0.55; cursor: default; }
.mxp-meme-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.mxp-chip, .mxp-chip-active {
  padding: 3px 10px;
  font-size: 12px;
  line-height: 18px;
}
.mxp-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent);
}
.mxp-dialog {
  display: flex;
  flex-direction: column;
  width: min(820px, 100%);
  max-height: min(86vh, 720px);
  overflow: hidden;
  box-sizing: border-box;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 16px;
  background: var(--dsw-alias-bg-overlay);
  color: var(--dsw-alias-label-primary);
}
.mxp-dialog:focus { outline: none; }
.mxp-header {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.mxp-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}
.mxp-close {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font: inherit;
  font-size: 18px;
  line-height: 1;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.mxp-close:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
.mxp-dialog-meta {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px 16px 0;
}
.mxp-dialog-meta:empty { display: none; }
.mxp-tag-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  line-height: 18px;
  color: var(--dsw-alias-label-secondary);
}
.mxp-tag {
  padding: 1px 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
}
.mxp-columns {
  flex: 1;
  display: flex;
  min-height: 0;
}
.mxp-col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 12px 16px;
}
.mxp-col + .mxp-col { border-left: 1px solid var(--dsw-alias-border-l1); }
.mxp-col-title {
  margin: 0 0 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.mxp-pre {
  flex: 1;
  min-height: 0;
  margin: 0;
  overflow: auto;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
  white-space: pre-wrap;
  word-break: break-word;
}
.mxp-footer {
  flex: none;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.mxp-replace, .mxp-cancel {
  padding: 6px 14px;
  border-radius: 8px;
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  cursor: pointer;
}
.mxp-replace {
  border: 1px solid var(--dsw-alias-brand-primary);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.mxp-replace:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-1); }
.mxp-cancel {
  border: 1px solid var(--dsw-alias-border-l2);
  background: transparent;
  color: var(--dsw-alias-label-primary);
}
.mxp-cancel:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); }
.mxp-replace:disabled, .mxp-cancel:disabled { opacity: 0.55; cursor: default; }
@media (max-width: 640px) {
  .mxp-overlay { padding: 12px; align-items: flex-end; }
  .mxp-dialog { max-height: 92vh; border-radius: 14px; }
  .mxp-columns { flex-direction: column; overflow-y: auto; }
  .mxp-col { flex: none; }
  .mxp-col + .mxp-col {
    border-left: none;
    border-top: 1px solid var(--dsw-alias-border-l1);
  }
  .mxp-pre { overflow: visible; }
}
`

type Translate = (key: string, params?: Record<string, string | number>) => string
type CallResult =
  | { ok: true; value: XqcifyValue }
  | { ok: false; error: { code: string; message: string } }
type PendingMode = 'local' | 'llm' | null
type PreviewState = { source: string; rewritten: string; value: XqcifyValue }

const ERROR_KEYS: Readonly<Record<string, XqcifyLocaleKey>> = {
  'llm-unavailable': 'error.llmUnavailable',
  'no-model-route': 'error.noModel',
  'too-many-requests': 'error.busy',
  'llm-timeout': 'error.timeout',
  'llm-truncated': 'error.truncated',
  'llm-empty': 'error.empty',
  'llm-incomplete': 'error.incomplete',
  'llm-failed': 'error.failed',
  'input-too-large': 'error.tooLong',
  'invalid-json': 'error.invalid',
  'invalid-request': 'error.invalid',
  'unsupported-media-type': 'error.invalid',
  'method-not-allowed': 'error.invalid',
  network: 'error.network',
}

function fallbackTranslate(key: string, params?: Record<string, string | number>): string {
  let text = en[key as XqcifyLocaleKey] ?? key
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value))
    }
  }
  return text
}

function localizeError(error: { code: string; message: string }, t: Translate): string {
  const key = ERROR_KEYS[error.code]
  if (key) return t(key)
  return t('dialog.error', { message: error.message })
}

function formatWarnings(warnings: readonly RewriteWarning[], t: Translate): string[] {
  return warnings.map((warning) => {
    if (warning.code === 'conflict-meme-suppressed') {
      const memes = (warning.memes ?? []).map((id) => t(`meme.${id}` as XqcifyLocaleKey)).join(', ')
      return t('warning.conflict', { memes })
    }
    return t('warning.protected', { tokens: (warning.tokens ?? []).join(', ') })
  })
}

function makeNotice(base: string, warnings: readonly RewriteWarning[], t: Translate): string {
  const extra = formatWarnings(warnings, t)
  return extra.length > 0 ? `${base} ${extra.join(' ')}` : base
}

async function callRewriteApi(request: XqcifyRequest, signal: AbortSignal): Promise<CallResult> {
  try {
    const res = await fetch(REWRITE_URL, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal,
    })
    let data: RewriteApiResponse | null = null
    try {
      data = (await res.json()) as RewriteApiResponse
    } catch {
      data = null
    }
    if (res.ok && data?.ok) return { ok: true, value: data.value }
    if (data && !data.ok && data.error) {
      return { ok: false, error: { code: data.error.code, message: data.error.message } }
    }
    return { ok: false, error: { code: 'network', message: `HTTP ${res.status}` } }
  } catch (error) {
    if (signal.aborted) return { ok: false, error: { code: 'aborted', message: 'aborted' } }
    return {
      ok: false,
      error: {
        code: 'network',
        message: error instanceof Error ? error.message : String(error),
      },
    }
  }
}

function XqcifyDock({ useInput, input, inputActions, useDocumentPortal, t }: any) {
  const Portal = typeof useDocumentPortal === 'function' ? useDocumentPortal() : null
  const fallbackT = useCallback(fallbackTranslate, [])
  const tr: Translate = typeof t === 'function' ? t : fallbackT
  const titleId = useId()
  const descId = useId()
  const panelId = useId()

  const [targetLanguage, setTargetLanguage] = useState<InputLanguage>('en')
  const [intensity, setIntensity] = useState<XqcifyIntensity>('rage')
  const [selectedMemes, setSelectedMemes] = useState<readonly XqcMemeId[]>([])
  const [showMemes, setShowMemes] = useState(false)
  const [pending, setPending] = useState(false)
  const [pendingMode, setPendingMode] = useState<PendingMode>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [llmFailed, setLlmFailed] = useState(false)
  const [preview, setPreview] = useState<PreviewState | null>(null)
  const [confirmOverwrite, setConfirmOverwrite] = useState(false)

  const [originalDraft, setOriginalDraft] = useState<string | null>(null)
  const lastWrittenRef = useRef<string | null>(null)
  const rerollRef = useRef(0)
  const requestSeq = useRef(0)
  const abortRef = useRef<AbortController | null>(null)
  const aliveRef = useRef(true)
  const dialogRef = useRef<HTMLDivElement | null>(null)

  const liveDraft: string =
    typeof useInput === 'function' ? (useInput((state: any) => state?.draft ?? '') ?? '') : (input?.draft ?? '')
  const draft = liveDraft
  const previewOpen = preview !== null

  useEffect(() => {
    aliveRef.current = true
    return () => {
      aliveRef.current = false
      requestSeq.current += 1
      abortRef.current?.abort()
    }
  }, [])

  useEffect(() => {
    if (lastWrittenRef.current !== null && draft !== lastWrittenRef.current) {
      lastWrittenRef.current = null
      setOriginalDraft(null)
      rerollRef.current = 0
      setNotice(null)
    }
  }, [draft])

  const cancelPending = useCallback(() => {
    requestSeq.current += 1
    abortRef.current?.abort()
    abortRef.current = null
    setPending(false)
    setPendingMode(null)
  }, [])

  useEffect(() => {
    if (!previewOpen) {
      setConfirmOverwrite(false)
      return
    }
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const frame = window.requestAnimationFrame(() => dialogRef.current?.focus())
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        cancelPending()
        setPreview(null)
        setConfirmOverwrite(false)
        return
      }
      if (event.key !== 'Tab') return
      const root = dialogRef.current
      if (!root) return
      const nodes = [...root.querySelectorAll<HTMLElement>('button:not([disabled])')]
      if (nodes.length === 0) {
        event.preventDefault()
        root.focus()
        return
      }
      const first = nodes[0]!
      const last = nodes[nodes.length - 1]!
      if (!event.shiftKey && (document.activeElement === root || document.activeElement === last)) {
        event.preventDefault()
        first.focus()
      } else if (event.shiftKey && (document.activeElement === root || document.activeElement === first)) {
        event.preventDefault()
        last.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      window.cancelAnimationFrame(frame)
      document.removeEventListener('keydown', onKeyDown)
      if (previous?.isConnected) previous.focus()
    }
  }, [previewOpen, cancelPending])

  const getSource = useCallback(() => {
    if (originalDraft !== null && lastWrittenRef.current === draft) return originalDraft
    return draft
  }, [draft, originalDraft])

  const beginRequest = useCallback((mode: Exclude<PendingMode, null>) => {
    abortRef.current?.abort()
    const seq = ++requestSeq.current
    const controller = new AbortController()
    abortRef.current = controller
    setPending(true)
    setPendingMode(mode)
    setNotice(null)
    setError(null)
    setLlmFailed(false)
    return { seq, controller }
  }, [])

  const finishRequest = useCallback((seq: number, controller: AbortController) => {
    if (seq !== requestSeq.current || !aliveRef.current) return false
    abortRef.current = null
    setPending(false)
    setPendingMode(null)
    return true
  }, [])

  const runLocal = useCallback(async () => {
    const source = getSource()
    if (!source.trim()) {
      setError(null)
      setLlmFailed(false)
      setNotice(tr('button.empty'))
      return
    }
    const { seq, controller } = beginRequest('local')
    const reroll = rerollRef.current++
    const outcome = await callRewriteApi({
      text: source,
      mode: 'local',
      intensity,
      targetLanguage,
      ...(selectedMemes.length > 0 ? { memes: selectedMemes } : {}),
      reroll,
    }, controller.signal)
    if (!finishRequest(seq, controller)) return
    if (!outcome.ok) {
      if (outcome.error.code === 'aborted') return
      setError(localizeError(outcome.error, tr))
      return
    }
    setOriginalDraft(source)
    lastWrittenRef.current = outcome.value.rewritten
    inputActions.setDraft(outcome.value.rewritten)
    setNotice(makeNotice(tr('notice.localApplied'), outcome.value.warnings, tr))
  }, [beginRequest, finishRequest, getSource, inputActions, intensity, selectedMemes, targetLanguage, tr])

  const runLlm = useCallback(async (explicitSource?: string) => {
    const source = explicitSource ?? getSource()
    if (!source.trim()) {
      setError(null)
      setLlmFailed(false)
      setNotice(tr('button.empty'))
      return
    }
    const { seq, controller } = beginRequest('llm')
    const outcome = await callRewriteApi({
      text: source,
      mode: 'llm',
      intensity,
      targetLanguage,
      ...(selectedMemes.length > 0 ? { memes: selectedMemes } : {}),
    }, controller.signal)
    if (!finishRequest(seq, controller)) return
    if (!outcome.ok) {
      if (outcome.error.code === 'aborted') return
      setError(localizeError(outcome.error, tr))
      setLlmFailed(true)
      return
    }
    setConfirmOverwrite(false)
    setPreview({ source, rewritten: outcome.value.rewritten, value: outcome.value })
  }, [beginRequest, finishRequest, getSource, intensity, selectedMemes, targetLanguage, tr])

  const handleRestore = useCallback(() => {
    if (originalDraft === null) return
    lastWrittenRef.current = null
    rerollRef.current = 0
    setPreview(null)
    setConfirmOverwrite(false)
    inputActions.setDraft(originalDraft)
    setOriginalDraft(null)
    setError(null)
    setNotice(tr('notice.restored'))
  }, [inputActions, originalDraft, tr])

  const handleReplace = useCallback(() => {
    if (!preview) return
    if (draft !== preview.source && !confirmOverwrite) {
      setConfirmOverwrite(true)
      return
    }
    setOriginalDraft(preview.source)
    lastWrittenRef.current = preview.rewritten
    inputActions.setDraft(preview.rewritten)
    setPreview(null)
    setConfirmOverwrite(false)
    setError(null)
    setNotice(makeNotice(tr('notice.replaced'), preview.value.warnings, tr))
  }, [confirmOverwrite, draft, inputActions, preview, tr])

  const closePreview = useCallback(() => {
    cancelPending()
    setPreview(null)
    setConfirmOverwrite(false)
  }, [cancelPending])

  const toggleMeme = useCallback((id: XqcMemeId) => {
    setSelectedMemes((previous) => (
      previous.includes(id) ? previous.filter((meme) => meme !== id) : [...previous, id]
    ))
  }, [])

  const isLocalActive = originalDraft !== null && lastWrittenRef.current === draft
  const previewDraftChanged = preview !== null && draft !== preview.source
  const sourceHasCjk = /[\u3400-\u9fff]/.test(draft)
  const rawWarningLines = preview ? formatWarnings(preview.value.warnings, tr) : []
  const constraints: readonly ConstraintId[] = preview?.value.constraints ?? []

  const localLabel = pendingMode === 'local' ? tr('button.loading') : isLocalActive ? tr('button.reroll') : tr('button.local')
  const llmLabel = pendingMode === 'llm' ? tr('button.loading') : tr('button.llm')

  const dialog = preview ? (
    <div className="mxp-overlay">
      <div
        ref={dialogRef}
        className="mxp-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={previewDraftChanged ? descId : undefined}
        aria-busy={pending}
        tabIndex={-1}
      >
        <div className="mxp-header">
          <h2 className="mxp-title" id={titleId}>{tr('dialog.title')}</h2>
          <button
            type="button"
            className="mxp-close"
            aria-label={tr('aria.closeDialog')}
            onClick={closePreview}
          >
            ×
          </button>
        </div>
        <div className="mxp-dialog-meta">
          {error && <div className="mxp-error" role="alert">{error}</div>}
          {previewDraftChanged && (
            <div className="mxp-warning" id={descId}>{tr('dialog.overwriteHint')}</div>
          )}
          {rawWarningLines.map((line, index) => (
            <div className="mxp-warning" key={`${index}-${line}`} role="status">{line}</div>
          ))}
          {constraints.length > 0 && (
            <div className="mxp-tag-row">
              <span>{tr('dialog.constraints')}</span>
              {constraints.map((constraint) => (
                <span className="mxp-tag" key={constraint}>{tr(`constraint.${constraint}`)}</span>
              ))}
            </div>
          )}
        </div>
        <div className="mxp-columns">
          <section className="mxp-col">
            <h3 className="mxp-col-title">{tr('dialog.original')}</h3>
            <pre className="mxp-pre">{preview.source}</pre>
          </section>
          <section className="mxp-col">
            <h3 className="mxp-col-title">{tr('dialog.rewritten')}</h3>
            <pre className="mxp-pre">{preview.rewritten}</pre>
          </section>
        </div>
        <div className="mxp-footer">
          <button
            type="button"
            className="mxp-cancel"
            disabled={pending}
            onClick={() => void runLlm(preview.source)}
          >
            {pendingMode === 'llm' ? tr('button.loading') : tr('dialog.reroll')}
          </button>
          {previewDraftChanged && (
            <button
              type="button"
              className="mxp-cancel"
              disabled={pending}
              onClick={() => void runLlm(draft)}
            >
              {tr('dialog.regenerateCurrent')}
            </button>
          )}
          <button
            type="button"
            className="mxp-replace"
            disabled={pending}
            onClick={handleReplace}
          >
            {previewDraftChanged && confirmOverwrite ? tr('dialog.confirmOverwrite') : tr('dialog.replace')}
          </button>
          <button type="button" className="mxp-cancel" onClick={closePreview}>
            {tr('dialog.close')}
          </button>
        </div>
      </div>
    </div>
  ) : null

  return (
    <div className="mxp-wrapper" aria-busy={pending}>
      <style>{STYLE_CSS}</style>
      <span className="mxp-sr-only" role="status" aria-live="polite">
        {pending ? tr('aria.working') : ''}
      </span>
      <div className="mxp-dock">
        <button
          type="button"
          className="mxp-btn-primary"
          disabled={pending}
          onClick={() => { void runLocal() }}
        >
          {pendingMode === 'local' && <span className="mxp-spinner" aria-hidden="true" />}
          {localLabel}
        </button>

        <button
          type="button"
          className="mxp-btn"
          disabled={pending}
          onClick={() => { void runLlm() }}
        >
          {pendingMode === 'llm' && <span className="mxp-spinner" aria-hidden="true" />}
          {llmLabel}
        </button>

        <div className="mxp-seg" role="group" aria-label={tr('aria.outputLanguage')}>
          {INPUT_LANGUAGES.map((language) => (
            <button
              key={language}
              type="button"
              className={language === targetLanguage ? 'mxp-seg-active' : 'mxp-seg-btn'}
              aria-pressed={language === targetLanguage}
              disabled={pending}
              onClick={() => setTargetLanguage(language)}
            >
              {tr(`lang.${language}` as XqcifyLocaleKey)}
            </button>
          ))}
        </div>

        <div className="mxp-seg" role="group" aria-label={tr('aria.intensity')}>
          {XQCIFY_INTENSITIES.map((level) => (
            <button
              key={level}
              type="button"
              className={level === intensity ? 'mxp-seg-active' : 'mxp-seg-btn'}
              aria-pressed={level === intensity}
              disabled={pending}
              onClick={() => setIntensity(level)}
            >
              {tr(`intensity.${level}` as XqcifyLocaleKey)}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={showMemes || selectedMemes.length > 0 ? 'mxp-btn-active' : 'mxp-btn'}
          aria-expanded={showMemes}
          aria-controls={panelId}
          disabled={pending}
          onClick={() => setShowMemes((visible) => !visible)}
        >
          {tr('button.memes')}
          {selectedMemes.length > 0 ? ` (${selectedMemes.length})` : ''}
        </button>

        {isLocalActive && (
          <button type="button" className="mxp-btn" disabled={pending} onClick={handleRestore}>
            {tr('button.restore')}
          </button>
        )}

        {notice && <span className="mxp-notice" role="status" aria-live="polite">{notice}</span>}

        {!previewOpen && error && (
          <span className="mxp-error" role="alert">
            {error}
            {llmFailed && (
              <button type="button" className="mxp-fallback" onClick={() => { void runLocal() }}>
                {tr('button.fallback')}
              </button>
            )}
          </span>
        )}
      </div>

      {targetLanguage === 'en' && sourceHasCjk && (
        <div className="mxp-hint" role="note">{tr('hint.localLanguage')}</div>
      )}

      {showMemes && (
        <div className="mxp-meme-panel" id={panelId}>
          <div className="mxp-meme-header">
            <span className="mxp-meme-hint">{tr('memes.hint')}</span>
            {selectedMemes.length > 0 && (
              <button
                type="button"
                className="mxp-meme-clear"
                disabled={pending}
                onClick={() => setSelectedMemes([])}
              >
                {tr('memes.clear')}
              </button>
            )}
          </div>
          <div className="mxp-meme-grid" role="group" aria-label={tr('aria.memes')}>
            {XQC_MEME_IDS.map((id) => {
              const active = selectedMemes.includes(id)
              return (
                <button
                  key={id}
                  type="button"
                  className={active ? 'mxp-chip-active' : 'mxp-chip'}
                  aria-pressed={active}
                  disabled={pending}
                  onClick={() => toggleMeme(id)}
                >
                  {tr(`meme.${id}` as XqcifyLocaleKey)}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {dialog && (Portal ? <Portal>{dialog}</Portal> : dialog)}
    </div>
  )
}

export const inject = ['slots', 'locale']

export function apply(ctx: any) {
  ctx.effect(() => ctx.locale.register('mega-xqc-prompt', { zh, en }), 'mega-xqc-prompt: dictionaries')
  ctx.slots.inject('conversation.input.dock', () =>
    ctx.slots.register(
      {
        name: 'conversation.input.dock',
        id: 'mega-xqc-prompt',
        order: 25,
        locale: 'mega-xqc-prompt',
      },
      XqcifyDock,
    ),
  )
}
