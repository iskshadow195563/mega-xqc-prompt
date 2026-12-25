# Third-party notices and provenance

MEGA xQc Prompt is an independent, community-made DSH plugin. It is not endorsed by xQc, DeepSeek, OpenAI, or the upstream authors.

This repository is a substantially revised and expanded derivative of two MIT-licensed projects. Both copyright notices and license texts are reproduced below and remain part of the distributed package. Upstream-derived material stays under those MIT terms; the original additions in this repository are released under MITNC-1.1 (see `LICENSE`). The notices below are kept verbatim.

## 1. `43aquarius/dsh-xqcify`

- Source: <https://github.com/43aquarius/dsh-xqcify>
- Reviewed commit: `a2e5d5050c3d47a1285d3029a58d3ff85165c481` (2026-12-16)
- Used as the direct DSH-port baseline: dual-mode structure, Host/Client bundle shape, local rewrite engine, scene/voice data, prompt-building approach, and documentation/UI concepts.
- Changes in this repository include a new package identity and route, authenticated API, runtime validation, request cancellation, LLM truncation and preservation checks, constraint-conflict suppression, new UI state handling, Traditional Chinese/English copy, new icon/preview artwork, build tooling, tests, and CI.

```text
MIT License

Copyright (c) 2026 43aquarius

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 2. `wishlessable/xQcify-for-Codex`

- Source: <https://github.com/wishlessable/xQcify-for-Codex>
- Reviewed commit: `ebd372d29cec466e88409ed90630b156a6870e55` (2026-12-16)
- The local scene bank, span protection, constraint extraction, quantity-aware reactions, and xQc cadence/STT material originate in this project and were adapted into TypeScript by the DSH port above.
- MEGA xQc Prompt keeps the upstream MIT license and attribution for the material derived from this project while adding DSH-native integration, constraint-safe meme suppression, bilingual metadata, and stricter data handling. The repository's original additions are licensed under MITNC-1.1.

```text
MIT License

Copyright (c) 2026 wishlessable and contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
