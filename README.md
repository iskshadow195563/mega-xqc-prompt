# MEGA xQc Prompt

把輸入框裡的普通需求，改寫成充滿 xQc 直播間節奏的提示詞。**快捷改寫完全在本機執行；AI 改寫先給左右對照，確認後才替換草稿。** 這是為 DeepSeek Harness（DSH）0.3.x 製作的獨立、可安裝插件。

[![DSH](https://img.shields.io/badge/DeepSeek_Harness-0.3.x-4d7cfe)](https://github.com/iskshadow195563/mega-xqc-prompt)
[![License: MITNC-1.1](https://img.shields.io/badge/License-MITNC--1.1-red.svg)](https://github.com/the-shop/mitnc/blob/v1.1/LICENSE)
![Local + AI](https://img.shields.io/badge/mode-local_%2B_AI-f59e0b)

> 社群趣味專案，未獲 xQc、DeepSeek 或 OpenAI 官方背書。上游原始出處與完整 MIT 授權聲明見 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)；本倉庫原創部分以 MITNC-1.1 授權，見 [LICENSE](LICENSE)。

## 能做什麼

- **輸入框上方常駐工具列**：掛在 `conversation.input.dock`，新會話與進行中的會話都能用。
- **⚡ 快捷改寫**：離線規則引擎，不呼叫模型、不花 Token。保留原文語句與限制，加入直播間吐槽、類比和節奏；可「⚡ 換一版」或「↩ 還原原文」。
- **✨ AI 改寫**：呼叫 DSH 目前選定的模型，把草稿語意重寫並可跨語言翻譯；先開左右對照預覽，可重新生成，按「替換到輸入框」才寫回。
- **原文限制優先**：辨識「不要用子代理」「只讀」「不要提交」「不要聯網」「成本／Token 上限」「保留既有 API」等明確限制；與限制衝突的梗會被略過，不硬塞 `Swarm` 或 `Evaporate`。
- **三檔強度、十個梗、EN／中文**：可指定梗；AI 模式完整翻成英文，快捷模式保留原文（EN 只加英文直播語氣，不假裝翻譯）。
- **不自動送出、不默默覆蓋**：AI 等待期間若草稿被修改，替換前必須再次確認；可按 Escape 或關閉取消請求。
- **可及性與版面**：焦點陷阱、焦點還原、鍵盤操作、狀態播報、窄螢幕堆疊、淺色／深色主題 token、減少動態偏好。

## 安裝（GitHub）

需要 **DSH 0.3.0-rc.4 以上、同一 0.3 系列**，且 Node.js 20 以上。倉庫已提交預構建的 `lib/index.js` 與 `lib/client.js`，GitHub 安裝不需要執行建置腳本，也不需要另外授權 `prepare`。

在 macOS、Linux 終端機或 Windows PowerShell／命令提示字元執行同一條指令（下列 commit 已經過完整檢查與乾淨 profile 的 GitHub 安裝驗證；本倉庫的提交歷史可在 GitHub 查看）：

```bash
dsh plugin --profile desktop add github:iskshadow195563/mega-xqc-prompt#e094c19f1126c713b3e5f806928eddf1ad0e9a4b
```

或者在 DSH 的插件管理介面（**Plugins → Add plugin**）選擇以 GitHub 規格
`github:iskshadow195563/mega-xqc-prompt#e094c19f1126c713b3e5f806928eddf1ad0e9a4b` 安裝。安裝後重新開啟或重新載入 DSH 頁面。

移除插件：

```bash
dsh plugin --profile desktop remove dsh-mega-xqc-prompt
```

> 請勿手動編輯 `~/.dsh/profiles/*/package.json` 或把檔案複製進 `node_modules`；`dsh plugin` 或 DSH 插件管理員才會正確維護 profile 的 bundle 清單與依賴。`desktop` 是你的 profile 名稱時可直接使用；其他 profile 請替換 `desktop`。
>
> 插件本體（Host／Client）、建置與測試腳本均不使用 POSIX shell、`/tmp` 或平台專用路徑；GitHub Actions 會在 `ubuntu-latest`、`macos-latest`、`windows-latest` 的 Node 20 與 22 上執行同一套檢查。

## 使用方式

1. 在 DSH 新會話或既有會話的輸入框輸入普通需求，例如：
   `幫我修復登入逾時，不要改動現有 JWT 介面，並保留 500ms 逾時設定。`
2. 選「EN／中文」與「輕度／中度／重度」；需要指定梗時打開「指定梗」。
3. 按 **⚡ 快捷改寫**：立即把草稿換成帶直播語氣的新版本；可「⚡ 換一版」或「↩ 還原原文」。
4. 要完整翻譯或更大幅度重寫，按 **✨ AI 改寫**：等待期間原稿不變；完成後在預覽核對原文與結果、保留的限制與警告，再按「替換到輸入框」。
5. 最後由你檢查內容並自行送出。插件不會自動送出，也不會把草稿加入會話歷史或寫入磁碟。

### 快捷模式與 AI 模式的差別

| | ⚡ 快捷改寫 | ✨ AI 改寫 |
|---|---|---|
| 執行位置 | 本機 DSH Host 程序 | DSH 目前選定的模型供應商 |
| 是否花模型 Token | 否 | 是 |
| 中文草稿選 EN | 保留中文原文，外加英文直播語氣 | 完整翻成英文並重寫 |
| 結果呈現 | 直接套用到輸入框，可還原 | 左右對照預覽，確認後才替換 |
| 需要模型設定 | 不需要 | 需要可用的 DSH LLM 服務與模型路由 |
| 送出 | 永遠由你手動送出 | 永遠由你手動送出 |

## 安全、隱私與保真邊界

- **API 需要 DSH 認證**：唯一端點是 `POST /mega-xqc/api/rewrite`，採 DSH 的 `auth: 'required'` 與 exact route；沒有匿名 prefix，也沒有 health 端點。
- **只在需要時呼叫模型**：快捷模式不碰模型服務；AI 模式只在你按「✨ AI 改寫」或「重新生成」時，將目前草稿、語言／強度／梗選項送給 DSH 設定的模型。插件不保存草稿、不加入遙測，也不把會話歷史送給模型。
- **輸入有界**：預設草稿上限 12,000 字元、AI 同時最多 2 個請求、60 秒逾時、AI 最多 4,096 輸出 Token；均可由下方設定調整。
- **不會把半成品當完成**：AI 回應碰到 Token 上限、空回應、沒有正常結束、逾時或供應商錯誤，都會明確報錯，不替換草稿。
- **保真只是護欄，不是證明**：限制辨識與受保護片段檢查（程式碼、路徑、URL、數字）是啟發式檢查；AI 仍可能改變語氣或語意。請務必在預覽核對後再送出，尤其是並行、成本、只讀與提交限制。

## 設定

預設跟隨 DSH 目前的 `agentDefaultModel`。要固定模型或調整上限，可在 profile 的 `cordis.patch.yml` 以 row id `mega-xqc-prompt` 覆蓋**完整** config（Cordis 覆蓋會取代整份 config，不是深度合併）：

```yaml
- id: mega-xqc-prompt
  name: dsh-mega-xqc-prompt
  config:
    # provider 與 model 必須成對設定；不設定就使用預設模型
    # provider: your-provider
    # model: your-model
    # temperature: 0.4          # 不填就不傳，避免模型不支援
    maxTokens: 4096              # 256–8192，預設 4096
    timeoutMs: 60000             # 1000–120000，預設 60000
    maxInputChars: 12000         # 100–50000，預設 12000
    maxConcurrentRequests: 2     # 1–8，預設 2
```

- `provider`／`model` 只能同時設定或同時省略。
- `temperature` 省略時不送往模型；設定範圍 0–2。
- 若選用的模型不支援目前設定，AI 改寫會回傳結構化錯誤；快捷改寫仍可使用。
- 修改 profile 設定前請先備份；插件本身不修改你的 profile 設定。

## 常見問題

- **看不到工具列**：確認插件在 **Plugins** 已啟用、DSH 版本是 0.3.x，並重新載入頁面。這個插件只掛在 `conversation.input.dock`，需要目前 Web 組合有該 slot。
- **AI 按鈕失敗**：先確認 DSH 已選模型，或改用「⚡ 快捷改寫」。沒有可用 LLM 服務時 AI 回傳 `llm-unavailable`；沒有模型路由時回傳 `no-model-route`。
- **出現「已略過與原文限制衝突的梗」**：原文有「不要用子代理」或成本上限，插件主動抑制衝突梗以保留限制，不是壞掉。
- **EN 模式怎麼還有中文**：快捷模式不翻譯，只保留原文加英文語氣；要完整英文請用 AI 改寫。AI 碰到 Token 上限時不會偷偷接受截斷結果。
- **Node 版本**：建置與測試使用 Node 20／22，並在 macOS／Windows／Linux 三平台 CI 驗證；DSH Desktop 隨附執行環境不受影響。

## 開發與驗證

```bash
npm ci
npm run check     # typecheck + tests + deterministic build check + manifest/package check
npm run build     # 重建 lib/index.js 與 lib/client.js
```

- `src/host.ts`：受認證的精確 HTTP 路由、zod 驗證、並行／逾時／取消、LLM 串流契約與錯誤映射。
- `src/constraints.ts`：限制偵測、衝突梗抑制、受保護片段抽取與 AI 保真警告。
- `src/local-engine.ts`、`src/scenes.ts`、`src/voice-data.ts`：離線規則引擎與語料。
- `src/llm-prompt.ts`：JSON 化的草稿資料邊界與限制優先的系統提示。
- `src/client.tsx`：`conversation.input.dock` UI、預覽、焦點管理、請求生命週期與樣式。
- `lib/`：已提交的建置產物，GitHub 安裝直接使用。
- `.github/workflows/ci.yml`：Ubuntu／macOS／Windows × Node 20／22 上執行完整檢查。
- 測試：`test/*.test.ts`，含 20 個單元／契約測試案例，涵蓋限制衝突、字面保留、輸入驗證、匿名路由契約、逾時、並行、Client 取消與各類 LLM 失敗。

### 驗證範圍

- 只承諾目前驗證過的 DSH `0.3.0-rc.4`；`engines.dsh` 開放同 `0.3.x` 相容版本，但新版本仍應重跑實機驗收。
- 本地規則引擎不保證語意等價；AI 模式依你選定的供應商與模型而異。
- 社群梗與語氣可能不適合所有工作場景；請在發送前確認草稿。

## 授權與出處

- 本倉庫原創部分以 [MITNC-1.1（MIT + No Capture）](LICENSE) 公開發佈；這是 source-available 授權，不是 OSI 認可的開源授權。完整條款見 [LICENSE](LICENSE)。
- 直接改寫自 [43aquarius/dsh-xqcify](https://github.com/43aquarius/dsh-xqcify)；本地規則、場景與文案的源頭是 [wishlessable/xQcify-for-Codex](https://github.com/wishlessable/xQcify-for-Codex)。上游衍生部分仍依其 MIT 授權，不因本倉庫新增的 MITNC-1.1 而改變；兩個上游的完整 MIT 聲明均保留於 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
- 圖示與功能插圖為本倉庫原創，不含第三方品牌資產。

## English quick start

MEGA xQc Prompt is a community-made DeepSeek Harness 0.3.x plugin. It adds a toolbar above the composer: **Quick rewrite** runs locally and keeps your original wording; **AI rewrite** uses your selected DSH model and opens a before/after preview before replacing the draft. Explicit source limits suppress conflicting memes, and truncated/failed model responses are rejected. Nothing is sent automatically.

Install from GitHub with a verified commit:

```bash
dsh plugin --profile desktop add github:iskshadow195563/mega-xqc-prompt#e094c19f1126c713b3e5f806928eddf1ad0e9a4b
```

Configuration, privacy details, and limitations are described above. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for upstream attribution and [CHANGELOG.md](CHANGELOG.md) for this release's changes.
