# 單張圖卡專案

產生**風格統一**的教學圖卡，用於課堂分享。領域：資料庫原理。

## 流程

```
① notes/   筆記 .md（內容層：文字、結構、出處）
     ↓
② html/    單頁 HTML 圖卡（版面層：無插圖）
     ↓
③ png/     最終 PNG 圖卡（加上 SVG 插圖後截圖）
```

## 規格摘要

| 項目 | 規定 |
|---|---|
| 單位 | 一個主題一張 |
| 重點數 | 每張 3 個 |
| 產出 | 每個主題 5 張：學習圖卡 A4、16:9、9:16＋主題封面 16:9＋手機海報 9:16 |
| 出處 | APA 第 7 版，印在圖卡上 |
| 風格 | 見 [`skill/pudding-db-cards/SKILL.md`](skill/pudding-db-cards/SKILL.md)（牛皮紙扁平插畫＋三花貓布丁）；安裝用的壓縮檔是 `pudding-db-cards.skill` |
| 插圖 | HTML + SVG 向量插圖 |
| PNG 轉檔 | Playwright 瀏覽器自動截圖 |

## 資料夾

| 資料夾 | 內容 |
|---|---|
| `notes/` | 筆記 .md，`_template.md` 為格式範本 |
| `html/` | HTML 圖卡（內嵌 CSS，可單獨分享） |
| `png/` | 最終 PNG 圖卡 |
| `style/` | 共用排版 CSS、風格 CSS、布丁與插圖程式 |
| `assets/` | SVG 插圖素材 |
| `scripts/` | 內嵌 CSS、截圖等工具程式 |

## 命名規則

三個資料夾用同一個編號與主題名稱：

```
notes/001-關聯式模型.md
html/001-關聯式模型-a4.html   png/001-關聯式模型-a4.png
html/001-關聯式模型-16x9.html png/001-關聯式模型-16x9.png
html/001-關聯式模型-9x16.html png/001-關聯式模型-9x16.png
```

詳細規則見 `AGENTS.md`。
