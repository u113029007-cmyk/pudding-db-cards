# style/：轉檔程式使用的共用素材

- `layout.css`：排版（第 ② 階段 HTML 使用）
- `theme.css`：紙紋、白紙卡片、主題色等風格（第 ③ 階段 PNG 使用）
- `cat.js`：布丁的畫法，6 種姿勢（stand、wave、hold、point、side、back）
- `illus.js`：插圖與配飾元件

`scripts/build_html.py` 與 `scripts/build_png.py` 會直接讀這裡的檔案，請勿刪除。
這些檔案和 `skill/pudding-db-cards/assets/` 內容相同；修改時兩邊要一起更新，並重新打包 `pudding-db-cards.skill`。
