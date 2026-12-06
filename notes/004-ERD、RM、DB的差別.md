---
id: "004"
title: ERD、RM、DB 的差別
subtitle: 先畫關係、再定表格、最後才存資料，三樣東西分別在哪一步？
domain: 資料庫原理
sizes: [a4, 16x9, 9x16]
---

## 重點一：ERD，畫出實體和關係

實體關係模型把現實世界看成一個個「實體」，以及實體之間的「關係」。[1] ERD（實體關係圖）就是這個模型的畫法：實體集合畫成長方形，關係集合畫成菱形。[3] 它用在資料庫設計的概念設計階段，這時還不談表格怎麼存。[2][3]

## 重點二：RM，定出每張表的結構

關聯綱要的寫法是「表名(欄位1, 欄位2, …)」；把整個資料庫的關聯綱要畫在一起，主鍵加底線，外鍵用箭頭連到它參照的表。[2][3] ERD 轉成關聯綱要有固定步驟：每個實體變成一張表，一對多在「多」那一端加外鍵，多對多另外開一張表。[2]

## 重點三：DB，真正存進去的資料

資料庫綱要描述結構、資料型態和限制，很少變動；資料庫狀態（又稱實例）是某個時間點實際存著的資料，每次更新都會改變。[2] 在關聯模型裡，資料庫狀態就是每個關聯綱要各自存著的那組資料列合在一起，課本把它記作 DB。[2]

## 出處

[1] Chen, P. P.-S. (1976). The entity-relationship model: Toward a unified view of data. *ACM Transactions on Database Systems, 1*(1), 9–36. https://doi.org/10.1145/320434.320440
[2] Elmasri, R., & Navathe, S. B. (2016). *Fundamentals of database systems* (7th ed.). Pearson.
[3] Silberschatz, A., Korth, H. F., & Sudarshan, S. (2020). *Database system concepts* (7th ed.). McGraw-Hill Education.

<!--
撰寫備註（不印在圖卡上）
- 依使用者指定，RM 解讀為「關聯綱要／關聯圖」(relational schema / schema diagram)，不是 Codd 的關聯模型本身。
- 內容為英文來源的中文改寫，非逐字翻譯。副標、三個小標都是自加口語，來源沒有這些句子。
- 「關聯圖」對應教科書的 schema diagram（[2] 定義為資料庫綱要的圖示）；這個對應是本筆記的推論，課堂用語以黃三益《資料庫的核心理論與實務》為準，本次未核對該書。
- [2][3] 本次未翻閱教科書本文，是用作者官方投影片核對：
  [2] Elmasri & Navathe 第 7 版投影片 Ch2、Ch3、Ch5、Ch9（Purdue CS448 課程網頁轉載，Copyright 2016）
      https://www.cs.purdue.edu/homes/bb/cs448_Fall2017/lpdf/Chapter02.pdf （綱要 vs 狀態）
      https://www.cs.purdue.edu/homes/bb/cs448_Fall2017/lpdf/Chapter05.pdf （關聯綱要、DB = {r1, …, rm}、主鍵底線、外鍵指向被參照表）
      https://www.cs.purdue.edu/homes/bb/cs448_Fall2017/lpdf/Chapter09.pdf （ER 轉關聯 Step 1、4、5）
  [3] db-book.com 官方第 7 版投影片 ch2（instructor 綱要範例、schema/instance）、ch6（設計階段、長方形與菱形、E-R 轉 schema）
- 重點一：「現實世界由實體與關係組成」取自 [1] 摘要。「概念設計」取自 [2] Ch3「設計資料庫的 conceptual schema」與 [3] ch6 設計階段。「這時還不談表格怎麼存」是依 [3] ch6 把表格綱要放在下一步 logical design 所做的口語化說明。
- 重點二：卡片內文不放 instructor 例子（版面因素），改在說明圖表呈現；instructor 綱要是 [3] 的範例，表名和欄位保留英文原文。[3] 的轉換規則寫法略有差異：一對多時，若「多」那端是全部參與才直接加欄位，否則可能出現空值；卡片採 [2] 的步驟寫法，未放這個細節。
- 重點三：「綱要很少變動、狀態每次更新都變」「狀態又稱 instance」取自 [2] Ch2；「DB = {r1, …, rm}」取自 [2] Ch5 的 relational database state 定義。
- 未放入：三層綱要架構（外部／概念／內部），因為和 ERD 的「概念設計」名稱相近，怕混淆。
- HTML 階段的說明圖表打算用 [3] 的 instructor / department 例子（ERD 小圖 → 關聯綱要 → 兩三列資料）。綱要本身取自來源；表格裡填的資料列若是自擬，標「為示意」。
-->
