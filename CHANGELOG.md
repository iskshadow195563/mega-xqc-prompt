# Changelog

## Unreleased

### License

- Relicensed the repository's original work from MIT to MITNC-1.1 (MIT + No Capture, source-available). Upstream-derived material remains under the MIT notices in `THIRD_PARTY_NOTICES.md`.

## 0.2.0 — 2026-12-21

First independent **MEGA xQc Prompt** release for DeepSeek Harness 0.3.x.

### Security and data flow

- Replaced the anonymous prefix API with one exact, authenticated `POST /mega-xqc/api/rewrite` route.
- Added strict JSON, content-type, field, meme-whitelist, input-length, concurrency, and timeout validation.
- Added request cancellation when the client aborts, and explicit failures for truncated, empty, failed, or incomplete LLM responses.
- Wrapped the draft as JSON data in AI prompts and added post-generation checks for protected code, paths, URLs, and numbers.
- Added third-party MIT notices and provenance for both upstream projects.

### Rewriting behavior

- Explicit source limits now override conflicting memes (`Swarm`/`Zerg`/`Hivemind` with no-subagent limits; `Evaporate` with cost/token caps).
- Added source-constraint chips and non-fatal warnings in the UI.
- Local mode keeps the original wording; the UI now states clearly that quick mode does not translate.
- Added deterministic, locked builds and type checking.
- Removed unused `prepare` build flow so GitHub installs use committed `lib/` artifacts directly.

### Interface

- Added stale-response protection, draft-change detection before replacing, request cancellation, and focus restoration.
- Added accessible dialog focus trapping, Escape handling, `aria-pressed` controls, live status announcements, responsive stacked preview, and reduced-motion handling.
- Removed global `document.head` style injection; styles now live inside the mounted plugin.
- Added localized Plugin Manager metadata, an original icon, and a self-contained feature illustration.
- Added Traditional Chinese and English UI copy.

### Verification

- Added unit, contract, manifest, deterministic-build, and packed-file-list checks.
- Added cross-platform GitHub Actions CI on macOS, Windows, and Linux with Node 20 and 22.
