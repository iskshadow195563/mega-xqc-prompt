window.__ModuleLoader__.load({
  id: "dsh-mega-xqc-prompt",
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";var W=Object.defineProperty;var Ce=Object.getOwnPropertyDescriptor;var Ee=Object.getOwnPropertyNames;var Ae=Object.prototype.hasOwnProperty;var Le=(o,i)=>{for(var n in i)W(o,n,{get:i[n],enumerable:!0})},Me=(o,i,n,l)=>{if(i&&typeof i=="object"||typeof i=="function")for(let u of Ee(i))!Ae.call(o,u)&&u!==n&&W(o,u,{get:()=>i[u],enumerable:!(l=Ce(i,u))||l.enumerable});return o};var Se=o=>Me(W({},"__esModule",{value:!0}),o);var Oe={};Le(Oe,{apply:()=>He,inject:()=>Pe});module.exports=Se(Oe);var a=require("react");var le={"button.local":"\u26A1 \u5FEB\u6377\u6539\u5BEB","button.reroll":"\u26A1 \u63DB\u4E00\u7248","button.llm":"\u2728 AI \u6539\u5BEB","button.loading":"\u6539\u5BEB\u4E2D\u2026","button.restore":"\u21A9 \u9084\u539F\u539F\u6587","button.memes":"\u6307\u5B9A\u6897","button.empty":"\u8ACB\u5148\u5728\u8F38\u5165\u6846\u8F38\u5165\u63D0\u793A\u8A5E","button.fallback":"\u6539\u7528\u5FEB\u6377\u6539\u5BEB","lang.en":"EN","lang.zh":"\u4E2D\u6587","intensity.cook":"\u8F15\u5EA6","intensity.rage":"\u4E2D\u5EA6","intensity.hivemind":"\u91CD\u5EA6","meme.swarm":"\u958B\u8702\u7FA4 (Swarm)","meme.mega_cook":"\u5168\u529B\u8F38\u51FA (Mega cook)","meme.zerg":"\u87F2\u6D77\u7206\u5175 (Zerg)","meme.rage":"\u5486\u54EE\u50AC\u8FA6 (Rage)","meme.evaporate":"\u4E0D\u8A08\u6210\u672C (Evaporate)","meme.promote":"\u63D0\u62D4\u4E3B\u7BA1 (Promote)","meme.fired":"\u5E79\u4E0D\u597D\u5C31\u958B\u9664 (Fired)","meme.test_you":"\u670D\u5F9E\u6027\u6E2C\u8A66 (I lied)","meme.no_slop":"\u62D2\u7D55\u6C34\u8CA8 (No Slop)","meme.hivemind":"\u8702\u5DE2\u5354\u540C (Hivemind)","memes.hint":"\u4E0D\u9078\u5247\u6309\u5F37\u5EA6\u81EA\u52D5\u642D\u914D\uFF1B\u9EDE\u9078\u53EF\u6307\u5B9A\u8981\u52A0\u5165\u7684\u6897\u3002\u539F\u6587\u7684\u660E\u78BA\u9650\u5236\u512A\u5148\u65BC\u6897\u3002","memes.clear":"\u6E05\u7A7A\u5DF2\u9078","constraint.no-subagents":"\u7981\u6B62\u5B50\u4EE3\u7406","constraint.read-only":"\u552F\u8B80\uFF0F\u53EA\u5206\u6790","constraint.no-commit":"\u4E0D\u63D0\u4EA4\uFF0F\u4E0D\u63A8\u9001","constraint.no-network":"\u4E0D\u806F\u7DB2\uFF0F\u4E0D\u5B89\u88DD","constraint.budget-cap":"\u6210\u672C\u6216 Token \u4E0A\u9650","constraint.keep-api":"\u4FDD\u7559\u65E2\u6709 API","warning.conflict":"\u5DF2\u7565\u904E\u8207\u539F\u6587\u9650\u5236\u885D\u7A81\u7684\u6897\uFF1A{memes}","warning.protected":"AI \u7D50\u679C\u7F3A\u5C11\u539F\u6587\u7247\u6BB5\uFF1A{tokens}","hint.localLanguage":"\u5FEB\u6377\u6A21\u5F0F\u4E0D\u7FFB\u8B6F\uFF1AEN \u6703\u4FDD\u7559\u539F\u6587\u4E26\u52A0\u4E0A\u82F1\u6587\u76F4\u64AD\u8A9E\u6C23\uFF1B\u8981\u5B8C\u6574\u82F1\u6587\u8ACB\u7528 AI \u6539\u5BEB\u3002","notice.localApplied":"\u5DF2\u5957\u7528\u5FEB\u6377\u6539\u5BEB\uFF1B\u53EF\u7528\u300C\u9084\u539F\u539F\u6587\u300D\u53D6\u56DE\u539F\u7A3F\u3002","notice.restored":"\u5DF2\u9084\u539F\u539F\u6587\u3002","notice.replaced":"\u5DF2\u628A AI \u6539\u5BEB\u7D50\u679C\u5957\u7528\u5230\u8F38\u5165\u6846\u3002","dialog.title":"AI \u6539\u5BEB\u9810\u89BD","dialog.original":"\u539F\u6587","dialog.rewritten":"\u6539\u5BEB\u5F8C","dialog.replace":"\u66FF\u63DB\u5230\u8F38\u5165\u6846","dialog.reroll":"\u91CD\u65B0\u751F\u6210","dialog.close":"\u95DC\u9589","dialog.confirmOverwrite":"\u78BA\u8A8D\u8986\u84CB\u76EE\u524D\u8349\u7A3F","dialog.overwriteHint":"\u7B49\u5F85\u671F\u9593\u8F38\u5165\u6846\u5DF2\u88AB\u4FEE\u6539\u3002\u76F4\u63A5\u66FF\u63DB\u6703\u8986\u84CB\u76EE\u524D\u5167\u5BB9\uFF1B\u4E5F\u53EF\u4EE5\u5148\u7528\u76EE\u524D\u8349\u7A3F\u91CD\u65B0\u751F\u6210\u3002","dialog.regenerateCurrent":"\u7528\u76EE\u524D\u8349\u7A3F\u91CD\u65B0\u751F\u6210","dialog.constraints":"\u4FDD\u7559\u7684\u539F\u6587\u9650\u5236","dialog.error":"\u6539\u5BEB\u5931\u6557\uFF1A{message}","aria.outputLanguage":"\u8F38\u51FA\u8A9E\u6C23\u8A9E\u8A00","aria.intensity":"\u6539\u5BEB\u5F37\u5EA6","aria.closeDialog":"\u95DC\u9589\u6539\u5BEB\u9810\u89BD","aria.dialog":"AI \u6539\u5BEB\u9810\u89BD\u5C0D\u8A71\u6846","aria.working":"\u6B63\u5728\u6539\u5BEB\uFF0C\u8ACB\u7A0D\u5019","aria.memes":"\u6307\u5B9A\u6897\u9078\u64C7","error.llmUnavailable":"\u76EE\u524D DSH \u6C92\u6709\u53EF\u7528\u7684 LLM \u670D\u52D9\uFF0C\u8ACB\u6539\u7528\u5FEB\u6377\u6539\u5BEB\u3002","error.noModel":"\u5C1A\u672A\u9078\u5B9A\u9810\u8A2D\u6A21\u578B\uFF1B\u8ACB\u5148\u5728 DSH \u9078\u64C7\u6A21\u578B\uFF0C\u6216\u6539\u7528\u5FEB\u6377\u6539\u5BEB\u3002","error.busy":"\u5DF2\u6709\u53E6\u4E00\u500B AI \u6539\u5BEB\u6B63\u5728\u57F7\u884C\uFF0C\u8ACB\u7A0D\u5F8C\u518D\u8A66\u3002","error.timeout":"AI \u6539\u5BEB\u903E\u6642\uFF0C\u539F\u7A3F\u6C92\u6709\u88AB\u66FF\u63DB\u3002","error.truncated":"AI \u56DE\u61C9\u78B0\u5230 Token \u4E0A\u9650\uFF0C\u5167\u5BB9\u4E0D\u5B8C\u6574\uFF0C\u56E0\u6B64\u4E0D\u6703\u7576\u6210\u5B8C\u6210\u54C1\u3002","error.empty":"AI \u6C92\u6709\u56DE\u50B3\u4EFB\u4F55\u6587\u5B57\uFF0C\u8ACB\u91CD\u65B0\u751F\u6210\u6216\u6539\u7528\u5FEB\u6377\u6539\u5BEB\u3002","error.incomplete":"AI \u56DE\u61C9\u4E0D\u5B8C\u6574\uFF0C\u8ACB\u91CD\u65B0\u751F\u6210\u3002","error.failed":"AI \u6539\u5BEB\u5931\u6557\uFF0C\u8ACB\u91CD\u65B0\u751F\u6210\u6216\u6539\u7528\u5FEB\u6377\u6539\u5BEB\u3002","error.tooLong":"\u63D0\u793A\u8A5E\u592A\u9577\uFF0C\u5DF2\u8D85\u904E\u6B64\u63D2\u4EF6\u7684\u8F38\u5165\u4E0A\u9650\u3002","error.invalid":"\u6539\u5BEB\u8ACB\u6C42\u683C\u5F0F\u4E0D\u6B63\u78BA\u3002","error.network":"\u7121\u6CD5\u9023\u7DDA\u5230 DSH \u7684\u6539\u5BEB\u7AEF\u9EDE\u3002"},Y={"button.local":"\u26A1 Quick rewrite","button.reroll":"\u26A1 Reroll","button.llm":"\u2728 AI rewrite","button.loading":"Rewriting\u2026","button.restore":"\u21A9 Restore original","button.memes":"Memes","button.empty":"Enter a prompt draft first","button.fallback":"Use quick rewrite","lang.en":"EN","lang.zh":"\u4E2D\u6587","intensity.cook":"Mild","intensity.rage":"Medium","intensity.hivemind":"Heavy","meme.swarm":"Spawn swarms","meme.mega_cook":"Mega cook","meme.zerg":"Zerg it","meme.rage":"Rage-prompt","meme.evaporate":"Evaporate tokens","meme.promote":"Promote to boss","meme.fired":"Fired","meme.test_you":"I lied to test you","meme.no_slop":"No slop","meme.hivemind":"Project Hivemind","memes.hint":"Leave empty to pick by intensity, or choose specific memes. Explicit limits in the draft override memes.","memes.clear":"Clear","constraint.no-subagents":"No subagents","constraint.read-only":"Read-only / analysis only","constraint.no-commit":"No commit / push","constraint.no-network":"No network / installs","constraint.budget-cap":"Cost or token cap","constraint.keep-api":"Keep existing API","warning.conflict":"Skipped memes that conflict with source limits: {memes}","warning.protected":"AI result is missing source fragments: {tokens}","hint.localLanguage":"Quick mode does not translate: EN keeps your wording and adds English streamer voice. Use AI rewrite for full English.","notice.localApplied":"Quick rewrite applied. Use Restore original to get your draft back.","notice.restored":"Original restored.","notice.replaced":"AI rewrite applied to the composer.","dialog.title":"AI rewrite preview","dialog.original":"Original","dialog.rewritten":"Rewritten","dialog.replace":"Replace composer","dialog.reroll":"Regenerate","dialog.close":"Close","dialog.confirmOverwrite":"Confirm overwrite","dialog.overwriteHint":"The composer changed while this preview was open. Replacing will overwrite the current draft; you can regenerate from the current draft first.","dialog.regenerateCurrent":"Regenerate from current draft","dialog.constraints":"Preserved source limits","dialog.error":"Rewrite failed: {message}","aria.outputLanguage":"Output voice language","aria.intensity":"Rewrite intensity","aria.closeDialog":"Close rewrite preview","aria.dialog":"AI rewrite preview dialog","aria.working":"Rewriting, please wait","aria.memes":"Meme selection","error.llmUnavailable":"No DSH LLM service is available right now. Try quick rewrite instead.","error.noModel":"No default model is selected. Choose a model in DSH or use quick rewrite.","error.busy":"Another AI rewrite is already running. Try again shortly.","error.timeout":"The AI rewrite timed out. Your draft was not replaced.","error.truncated":"The AI response hit the token limit and is incomplete, so it was not accepted.","error.empty":"The AI returned no text. Regenerate or use quick rewrite.","error.incomplete":"The AI response was incomplete. Regenerate to try again.","error.failed":"The AI rewrite failed. Regenerate or use quick rewrite.","error.tooLong":"This prompt exceeds the input limit of this plugin.","error.invalid":"The rewrite request was not valid.","error.network":"Could not reach the DSH rewrite endpoint."};var se=["cook","rage","hivemind"],ce=["swarm","mega_cook","zerg","rage","evaporate","promote","fired","test_you","no_slop","hivemind"];var de=["en","zh"];var e=require("react/jsx-runtime"),Te="/mega-xqc/api/rewrite",Xe=`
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
`,ze={"llm-unavailable":"error.llmUnavailable","no-model-route":"error.noModel","too-many-requests":"error.busy","llm-timeout":"error.timeout","llm-truncated":"error.truncated","llm-empty":"error.empty","llm-incomplete":"error.incomplete","llm-failed":"error.failed","input-too-large":"error.tooLong","invalid-json":"error.invalid","invalid-request":"error.invalid","unsupported-media-type":"error.invalid","method-not-allowed":"error.invalid",network:"error.network"};function De(o,i){let n=Y[o]??o;if(i)for(let[l,u]of Object.entries(i))n=n.replaceAll(`{${l}}`,String(u));return n}function pe(o,i){let n=ze[o.code];return n?i(n):i("dialog.error",{message:o.message})}function ge(o,i){return o.map(n=>{if(n.code==="conflict-meme-suppressed"){let l=(n.memes??[]).map(u=>i(`meme.${u}`)).join(", ");return i("warning.conflict",{memes:l})}return i("warning.protected",{tokens:(n.tokens??[]).join(", ")})})}function me(o,i,n){let l=ge(i,n);return l.length>0?`${o} ${l.join(" ")}`:o}async function ue(o,i){try{let n=await fetch(Te,{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify(o),signal:i}),l=null;try{l=await n.json()}catch{l=null}return n.ok&&l?.ok?{ok:!0,value:l.value}:l&&!l.ok&&l.error?{ok:!1,error:{code:l.error.code,message:l.error.message}}:{ok:!1,error:{code:"network",message:`HTTP ${n.status}`}}}catch(n){return i.aborted?{ok:!1,error:{code:"aborted",message:"aborted"}}:{ok:!1,error:{code:"network",message:n instanceof Error?n.message:String(n)}}}}function _e({useInput:o,input:i,inputActions:n,useDocumentPortal:l,t:u}){let V=typeof l=="function"?l():null,xe=(0,a.useCallback)(De,[]),r=typeof u=="function"?u:xe,G=(0,a.useId)(),Z=(0,a.useId)(),J=(0,a.useId)(),[y,be]=(0,a.useState)("en"),[I,fe]=(0,a.useState)("rage"),[x,B]=(0,a.useState)([]),[_,ye]=(0,a.useState)(!1),[p,P]=(0,a.useState)(!1),[R,H]=(0,a.useState)(null),[ee,v]=(0,a.useState)(null),[C,w]=(0,a.useState)(null),[ve,E]=(0,a.useState)(!1),[d,q]=(0,a.useState)(null),[O,h]=(0,a.useState)(!1),[k,A]=(0,a.useState)(null),f=(0,a.useRef)(null),j=(0,a.useRef)(0),L=(0,a.useRef)(0),N=(0,a.useRef)(null),K=(0,a.useRef)(!0),$=(0,a.useRef)(null),b=typeof o=="function"?o(t=>t?.draft??"")??"":i?.draft??"",U=d!==null;(0,a.useEffect)(()=>(K.current=!0,()=>{K.current=!1,L.current+=1,N.current?.abort()}),[]),(0,a.useEffect)(()=>{f.current!==null&&b!==f.current&&(f.current=null,A(null),j.current=0,v(null))},[b]);let M=(0,a.useCallback)(()=>{L.current+=1,N.current?.abort(),N.current=null,P(!1),H(null)},[]);(0,a.useEffect)(()=>{if(!U){h(!1);return}let t=document.activeElement instanceof HTMLElement?document.activeElement:null,s=window.requestAnimationFrame(()=>$.current?.focus()),g=m=>{if(m.key==="Escape"){m.preventDefault(),M(),q(null),h(!1);return}if(m.key!=="Tab")return;let c=$.current;if(!c)return;let D=[...c.querySelectorAll("button:not([disabled])")];if(D.length===0){m.preventDefault(),c.focus();return}let oe=D[0],ie=D[D.length-1];!m.shiftKey&&(document.activeElement===c||document.activeElement===ie)?(m.preventDefault(),oe.focus()):m.shiftKey&&(document.activeElement===c||document.activeElement===oe)&&(m.preventDefault(),ie.focus())};return document.addEventListener("keydown",g),()=>{window.cancelAnimationFrame(s),document.removeEventListener("keydown",g),t?.isConnected&&t.focus()}},[U,M]);let S=(0,a.useCallback)(()=>k!==null&&f.current===b?k:b,[b,k]),T=(0,a.useCallback)(t=>{N.current?.abort();let s=++L.current,g=new AbortController;return N.current=g,P(!0),H(t),v(null),w(null),E(!1),{seq:s,controller:g}},[]),X=(0,a.useCallback)((t,s)=>t!==L.current||!K.current?!1:(N.current=null,P(!1),H(null),!0),[]),re=(0,a.useCallback)(async()=>{let t=S();if(!t.trim()){w(null),E(!1),v(r("button.empty"));return}let{seq:s,controller:g}=T("local"),m=j.current++,c=await ue({text:t,mode:"local",intensity:I,targetLanguage:y,...x.length>0?{memes:x}:{},reroll:m},g.signal);if(X(s,g)){if(!c.ok){if(c.error.code==="aborted")return;w(pe(c.error,r));return}A(t),f.current=c.value.rewritten,n.setDraft(c.value.rewritten),v(me(r("notice.localApplied"),c.value.warnings,r))}},[T,X,S,n,I,x,y,r]),F=(0,a.useCallback)(async t=>{let s=t??S();if(!s.trim()){w(null),E(!1),v(r("button.empty"));return}let{seq:g,controller:m}=T("llm"),c=await ue({text:s,mode:"llm",intensity:I,targetLanguage:y,...x.length>0?{memes:x}:{}},m.signal);if(X(g,m)){if(!c.ok){if(c.error.code==="aborted")return;w(pe(c.error,r)),E(!0);return}h(!1),q({source:s,rewritten:c.value.rewritten,value:c.value})}},[T,X,S,I,x,y,r]),we=(0,a.useCallback)(()=>{k!==null&&(f.current=null,j.current=0,q(null),h(!1),n.setDraft(k),A(null),w(null),v(r("notice.restored")))},[n,k,r]),he=(0,a.useCallback)(()=>{if(d){if(b!==d.source&&!O){h(!0);return}A(d.source),f.current=d.rewritten,n.setDraft(d.rewritten),q(null),h(!1),w(null),v(me(r("notice.replaced"),d.value.warnings,r))}},[O,b,n,d,r]),te=(0,a.useCallback)(()=>{M(),q(null),h(!1)},[M]),ke=(0,a.useCallback)(t=>{B(s=>s.includes(t)?s.filter(g=>g!==t):[...s,t])},[]),ae=k!==null&&f.current===b,z=d!==null&&b!==d.source,Ie=/[\u3400-\u9fff]/.test(b),Ne=d?ge(d.value.warnings,r):[],ne=d?.value.constraints??[],Re=r(R==="local"?"button.loading":ae?"button.reroll":"button.local"),qe=r(R==="llm"?"button.loading":"button.llm"),Q=d?(0,e.jsx)("div",{className:"mxp-overlay",children:(0,e.jsxs)("div",{ref:$,className:"mxp-dialog",role:"dialog","aria-modal":"true","aria-labelledby":G,"aria-describedby":z?Z:void 0,"aria-busy":p,tabIndex:-1,children:[(0,e.jsxs)("div",{className:"mxp-header",children:[(0,e.jsx)("h2",{className:"mxp-title",id:G,children:r("dialog.title")}),(0,e.jsx)("button",{type:"button",className:"mxp-close","aria-label":r("aria.closeDialog"),onClick:te,children:"\xD7"})]}),(0,e.jsxs)("div",{className:"mxp-dialog-meta",children:[C&&(0,e.jsx)("div",{className:"mxp-error",role:"alert",children:C}),z&&(0,e.jsx)("div",{className:"mxp-warning",id:Z,children:r("dialog.overwriteHint")}),Ne.map((t,s)=>(0,e.jsx)("div",{className:"mxp-warning",role:"status",children:t},`${s}-${t}`)),ne.length>0&&(0,e.jsxs)("div",{className:"mxp-tag-row",children:[(0,e.jsx)("span",{children:r("dialog.constraints")}),ne.map(t=>(0,e.jsx)("span",{className:"mxp-tag",children:r(`constraint.${t}`)},t))]})]}),(0,e.jsxs)("div",{className:"mxp-columns",children:[(0,e.jsxs)("section",{className:"mxp-col",children:[(0,e.jsx)("h3",{className:"mxp-col-title",children:r("dialog.original")}),(0,e.jsx)("pre",{className:"mxp-pre",children:d.source})]}),(0,e.jsxs)("section",{className:"mxp-col",children:[(0,e.jsx)("h3",{className:"mxp-col-title",children:r("dialog.rewritten")}),(0,e.jsx)("pre",{className:"mxp-pre",children:d.rewritten})]})]}),(0,e.jsxs)("div",{className:"mxp-footer",children:[(0,e.jsx)("button",{type:"button",className:"mxp-cancel",disabled:p,onClick:()=>{F(d.source)},children:r(R==="llm"?"button.loading":"dialog.reroll")}),z&&(0,e.jsx)("button",{type:"button",className:"mxp-cancel",disabled:p,onClick:()=>{F(b)},children:r("dialog.regenerateCurrent")}),(0,e.jsx)("button",{type:"button",className:"mxp-replace",disabled:p,onClick:he,children:r(z&&O?"dialog.confirmOverwrite":"dialog.replace")}),(0,e.jsx)("button",{type:"button",className:"mxp-cancel",onClick:te,children:r("dialog.close")})]})]})}):null;return(0,e.jsxs)("div",{className:"mxp-wrapper","aria-busy":p,children:[(0,e.jsx)("style",{children:Xe}),(0,e.jsx)("span",{className:"mxp-sr-only",role:"status","aria-live":"polite",children:p?r("aria.working"):""}),(0,e.jsxs)("div",{className:"mxp-dock",children:[(0,e.jsxs)("button",{type:"button",className:"mxp-btn-primary",disabled:p,onClick:()=>{re()},children:[R==="local"&&(0,e.jsx)("span",{className:"mxp-spinner","aria-hidden":"true"}),Re]}),(0,e.jsxs)("button",{type:"button",className:"mxp-btn",disabled:p,onClick:()=>{F()},children:[R==="llm"&&(0,e.jsx)("span",{className:"mxp-spinner","aria-hidden":"true"}),qe]}),(0,e.jsx)("div",{className:"mxp-seg",role:"group","aria-label":r("aria.outputLanguage"),children:de.map(t=>(0,e.jsx)("button",{type:"button",className:t===y?"mxp-seg-active":"mxp-seg-btn","aria-pressed":t===y,disabled:p,onClick:()=>be(t),children:r(`lang.${t}`)},t))}),(0,e.jsx)("div",{className:"mxp-seg",role:"group","aria-label":r("aria.intensity"),children:se.map(t=>(0,e.jsx)("button",{type:"button",className:t===I?"mxp-seg-active":"mxp-seg-btn","aria-pressed":t===I,disabled:p,onClick:()=>fe(t),children:r(`intensity.${t}`)},t))}),(0,e.jsxs)("button",{type:"button",className:_||x.length>0?"mxp-btn-active":"mxp-btn","aria-expanded":_,"aria-controls":J,disabled:p,onClick:()=>ye(t=>!t),children:[r("button.memes"),x.length>0?` (${x.length})`:""]}),ae&&(0,e.jsx)("button",{type:"button",className:"mxp-btn",disabled:p,onClick:we,children:r("button.restore")}),ee&&(0,e.jsx)("span",{className:"mxp-notice",role:"status","aria-live":"polite",children:ee}),!U&&C&&(0,e.jsxs)("span",{className:"mxp-error",role:"alert",children:[C,ve&&(0,e.jsx)("button",{type:"button",className:"mxp-fallback",onClick:()=>{re()},children:r("button.fallback")})]})]}),y==="en"&&Ie&&(0,e.jsx)("div",{className:"mxp-hint",role:"note",children:r("hint.localLanguage")}),_&&(0,e.jsxs)("div",{className:"mxp-meme-panel",id:J,children:[(0,e.jsxs)("div",{className:"mxp-meme-header",children:[(0,e.jsx)("span",{className:"mxp-meme-hint",children:r("memes.hint")}),x.length>0&&(0,e.jsx)("button",{type:"button",className:"mxp-meme-clear",disabled:p,onClick:()=>B([]),children:r("memes.clear")})]}),(0,e.jsx)("div",{className:"mxp-meme-grid",role:"group","aria-label":r("aria.memes"),children:ce.map(t=>{let s=x.includes(t);return(0,e.jsx)("button",{type:"button",className:s?"mxp-chip-active":"mxp-chip","aria-pressed":s,disabled:p,onClick:()=>ke(t),children:r(`meme.${t}`)},t)})})]}),Q&&(V?(0,e.jsx)(V,{children:Q}):Q)]})}var Pe=["slots","locale"];function He(o){o.effect(()=>o.locale.register("mega-xqc-prompt",{zh:le,en:Y}),"mega-xqc-prompt: dictionaries"),o.slots.inject("conversation.input.dock",()=>o.slots.register({name:"conversation.input.dock",id:"mega-xqc-prompt",order:25,locale:"mega-xqc-prompt"},_e))}

    return module.exports;
  },
});
