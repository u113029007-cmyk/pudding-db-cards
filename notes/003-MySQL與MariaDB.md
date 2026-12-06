---
id: "003"
title: MySQL 與 MariaDB
subtitle: MySQL 是語言還是軟體？它和 MariaDB 又差在哪裡？
domain: 資料庫原理
sizes: [a4, 16x9, 9x16]
---

## 重點一：MySQL 是軟體，SQL 才是語言

MySQL 是一套資料庫管理系統（DBMS），由 Oracle 公司開發、發行並提供支援。[1] 名稱裡的 SQL 是結構化查詢語言（Structured Query Language），是存取資料庫最常用的標準化語言，由 ANSI/ISO SQL 標準定義。[1] 也就是說，MySQL 是讓我們用 SQL 來管理資料的軟體，SQL 本身才是語言。[1]

## 重點二：MariaDB 是從 MySQL 分出來的

2009 年 Oracle 買下 MySQL 後，MySQL 創辦人 Michael "Monty" Widenius 因為擔心 Oracle 的管理方式，把專案分支（fork）出去，取名為 MariaDB。[2] MariaDB 同樣是開源的關聯式資料庫管理系統；到 5.5 版為止，它的版本號都跟著 MySQL，2012 年 MariaDB 推出 10.0、MySQL 推出 5.6，從此版本號各走各的。[2]

## 重點三：高度相容，但越走越不同

MariaDB 的用戶端協定和 MySQL 相容，MySQL 的連接器（如 PHP、Python、Java）不用修改就能連上 MariaDB，很多情況下移除 MySQL、裝上 MariaDB 就能使用，資料檔通常不必轉換。[3] 不過 MariaDB 加了許多 MySQL 沒有的選項、擴充與儲存引擎，實作差異隨每個新版本變大，官方已不再用「直接替換」（drop-in replacement）來形容它。[2][3] 授權方面，MySQL 採用 GPL，另外販售商業授權版本；MariaDB 採用 GPLv2，並保證維持開源。[1][2]

## 出處

[1] Oracle Corporation. (n.d.). 1.2.1 What is MySQL? In *MySQL 8.0 reference manual*. Retrieved December 5, 2026, from https://dev.mysql.com/doc/refman/8.0/en/what-is-mysql.html
[2] MariaDB Foundation. (n.d.). *MariaDB in brief*. Retrieved December 5, 2026, from https://mariadb.org/en/
[3] MariaDB plc. (n.d.). MariaDB versus MySQL: Compatibility. In *MariaDB documentation*. Retrieved December 5, 2026, from https://mariadb.com/docs/release-notes/community-server/about/compatibility-and-differences/mariadb-vs-mysql-compatibility

<!--
撰寫備註（不印在圖卡上）
- 內容為三份英文官方文件的中文改寫，非逐字翻譯。
- 重點一第三句「MySQL 是讓我們用 SQL 來管理資料的軟體，SQL 本身才是語言」是本筆記依 [1] 前兩句自行歸納的結論，[1] 沒有這句原話。
- 標題「MySQL 與 MariaDB」、副標問句、三個小標都是自加口語，非來源用語。
- [1] 引用 8.0 版手冊：8.4 版頁面擷取時伺服器錯誤無法讀取；003-MySQL 筆記記載 8.4 版此段寫法相同，但本次未重新核對。
- [2] 頁面最後修改日為 2026-11-05，但頁面本身沒有標示發布日期，依 APA 7 寫 n.d.。
- [3] 頁面沒有列出作者或發行者名稱，「MariaDB plc」是依網域 mariadb.com 推定的公司名稱（推論）。
- [2][3] 都是 MariaDB 方的文件，屬於當事一方的說法；「分支原因是擔心 Oracle 的管理方式」是 MariaDB 基金會的陳述。
- 來源層級：三筆都是官方文件（第 2 級），沒有用到教科書或論文。
- 未放入：MySQL 與 MariaDB 名稱來自 Monty 兩個女兒 My 與 Maria（[2] 有寫），可作為海報或插圖的小彩蛋。
- 本筆記取代舊版 003-MySQL（舊檔移到 _to_delete/）。
- 名字彩蛋（My、Maria）決定放在 PNG 階段的插圖。
-->
