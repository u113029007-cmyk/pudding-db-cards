# 單張圖卡專案

產生**風格統一**的教學圖卡，用於課堂分享。領域：資料庫原理。

**作品集網頁**：https://u113029007-cmyk.github.io/pudding-db-cards/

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
| 單位 | 一個主題一套（5 張） |
| 重點數 | 每張 3 個 |
| 產出 | 每個主題 5 張：學習圖卡 A4、16:9、9:16＋主題封面 16:9＋手機海報 9:16 |
| 出處 | APA 第 7 版，印在圖卡上 |
| 風格 | 見 [`skill/pudding-db-cards/SKILL.md`](skill/pudding-db-cards/SKILL.md)（牛皮紙扁平插畫＋三花貓布丁）；安裝用的壓縮檔是 `pudding-db-cards.skill` |
| 插圖 | HTML + SVG 向量插圖 |
| PNG 轉檔 | Playwright 瀏覽器自動截圖 |

## 資料夾

| 位置 | 內容 |
|---|---|
| `notes/` | 筆記 .md，`_template.md` 為格式範本 |
| `html/` | HTML 圖卡（內嵌 CSS，可單獨分享） |
| `html/_src/` | 每個主題的內容原稿（`.body.html`）與插圖擺放（`.illus.js`） |
| `png/` | 最終 PNG 圖卡；`png/thumbs/` 是作品集網頁用的縮圖 |
| `style/` | 轉檔程式使用的排版 CSS、風格 CSS、布丁與插圖程式 |
| `skill/pudding-db-cards/` | 風格 skill（解壓縮版，可直接閱讀 `SKILL.md`） |
| `pudding-db-cards.skill` | 風格 skill（安裝用的壓縮檔） |
| `assets/` | 角色設定圖（布丁三視圖） |
| `scripts/` | `build_html.py`、`build_png.py`、`build_gallery.py` 與作品集註記 |
| `index.html` | 作品集網頁 |

## 命名規則

同一個主題在各資料夾用同一個「編號-主題」：

```
notes/001-主鍵與外鍵.md
html/001-主鍵與外鍵-a4.html        png/001-主鍵與外鍵-a4.png
html/001-主鍵與外鍵-16x9.html      png/001-主鍵與外鍵-16x9.png
html/001-主鍵與外鍵-9x16.html      png/001-主鍵與外鍵-9x16.png
html/001-主鍵與外鍵-封面-16x9.html png/001-主鍵與外鍵-封面-16x9.png
html/001-主鍵與外鍵-海報-9x16.html png/001-主鍵與外鍵-海報-9x16.png
```

詳細規則見 `AGENTS.md`。
