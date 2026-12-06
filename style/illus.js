// ===== 第 ③ 階段插圖庫：依 cat.js 的布丁與顆粒濾鏡 =====
// 每個函式回傳一個完整 <svg> 字串

function svgWrap(viewBox, inner, bg = '') {
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg"><defs>${GRAIN_DEFS}</defs>${bg}<g filter="url(#grain)">${inner}</g></svg>`;
}

// 放在白紙卡片上的角色，背後加一塊淡色圓形，避免白色身體和白紙融在一起
function blob(cx = 100, cy = 150, r = 100, color = '#F1E2C4') {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}"/>`;
}

// 布丁＋姿勢（可帶道具）
function pudding(pose, prop = '', uid = '', bg = '') {
  return svgWrap('-10 0 220 260', catSVG(pose, { prop, uid }), bg ? blob(100, 150, 98, bg) : '');
}

function puddingOpts(pose, opts = {}) {
  return svgWrap('-10 0 220 260', catSVG(pose, opts), opts.bg ? blob(100, 150, 98, opts.bg) : '');
}

// 物件比喻：兩張小資料表，用一條毛線連起來（外鍵）
function yarnTables(color = '#C48A10', soft = '#F4DFA6') {
  const table = (x, y, w, rows, hl) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${18 + rows * 16}" rx="8" fill="#FBF6EA"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="18" rx="8" fill="${color}"/><rect x="${x}" y="${y + 10}" width="${w}" height="8" fill="${color}"/>`;
    for (let i = 0; i < rows; i++) {
      s += `<rect x="${x + 8}" y="${y + 24 + i * 16}" width="${hl ? 16 : w - 16}" height="7" rx="3.5" fill="${hl ? soft : '#E2D3B4'}"/>`;
      if (hl) s += `<rect x="${x + 30}" y="${y + 24 + i * 16}" width="${w - 38}" height="7" rx="3.5" fill="#E2D3B4"/>`;
    }
    return s;
  };
  return svgWrap('0 0 240 130', `
    ${table(8, 22, 84, 4, true)}
    ${table(150, 10, 84, 5, true)}
    <path d="M 32 54 C 70 120, 120 -10, 166 42" stroke="#D9654B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="120" cy="112" r="15" fill="#D9654B"/>
    <path d="M108 104 Q 120 112, 132 106 M106 114 Q 120 122, 134 115 M112 98 Q 122 104, 130 99" stroke="#EE9A82" stroke-width="2.2" fill="none" stroke-linecap="round"/>
    <path d="M 120 97 C 112 80, 100 78, 92 70" stroke="#D9654B" stroke-width="3" fill="none" stroke-linecap="round"/>
  `);
}

// 情境圖：布丁舉手擋住一張「不存在的訂單」
function guardScene(color = '#C48A10', bg = '') {
  const paper = `
    <g transform="translate(205 120) rotate(14)">
      <rect x="-34" y="-42" width="68" height="84" rx="6" fill="#FBF6EA"/>
      <rect x="-24" y="-28" width="48" height="7" rx="3.5" fill="#E2D3B4"/>
      <rect x="-24" y="-14" width="36" height="7" rx="3.5" fill="#E2D3B4"/>
      <path d="M-18 4 L 18 34 M 18 4 L -18 34" stroke="#B5523B" stroke-width="7" stroke-linecap="round"/>
    </g>
    <path d="M168 70 l8 -10 M182 76 l12 -6 M160 62 l2 -13" stroke="${color}" stroke-width="3" stroke-linecap="round"/>`;
  return svgWrap('-10 0 270 260', catSVG('wave', { uid: 'g' }) + paper, bg ? blob(110, 150, 104, bg) : '');
}

// 小裝飾：毛線球
function yarnBall(color = '#D9654B', light = '#EE9A82') {
  return svgWrap('0 0 80 70', `
    <circle cx="36" cy="38" r="24" fill="${color}"/>
    <path d="M18 30 Q 36 42, 54 30 M16 42 Q 36 54, 56 42 M24 20 Q 38 28, 50 20" stroke="${light}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M58 46 C 70 52, 72 62, 78 64" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round"/>`);
}

// 小裝飾：腳印
function paws(color = '#BFA77C') {
  const p = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})" fill="${color}">
    <ellipse cx="0" cy="6" rx="7" ry="6"/><circle cx="-7" cy="-4" r="3"/><circle cx="-2" cy="-8" r="3"/><circle cx="4" cy="-8" r="3"/><circle cx="8" cy="-3" r="3"/></g>`;
  return svgWrap('0 0 120 50', p(14, 32, -20) + p(48, 18, -10) + p(84, 30, -20) + p(112, 14, -10));
}

// 小裝飾：閃光
function sparkles(color = '#C48A10') {
  const st = (x, y, r) => `<path d="M${x} ${y-r} Q ${x} ${y}, ${x+r} ${y} Q ${x} ${y}, ${x} ${y+r} Q ${x} ${y}, ${x-r} ${y} Q ${x} ${y}, ${x} ${y-r} Z" fill="${color}"/>`;
  return svgWrap('0 0 80 60', st(20, 22, 14) + st(52, 12, 8) + st(58, 44, 10));
}
// 小裝飾：散落的小鑰匙
function miniKey(color = '#E0A82A') {
  return svgWrap('-20 -20 80 40', keyProp(0, 0, color, 0.7));
}
// 小裝飾：愛心
function heart(color = '#E9978A') {
  return svgWrap('0 0 40 36', `<path d="M20 34 C 4 22, 0 14, 4 8 C 8 2, 16 2, 20 9 C 24 2, 32 2, 36 8 C 40 14, 36 22, 20 34 Z" fill="${color}"/>`);
}

// ===== 002 正規化新增道具（無描邊、套顆粒） =====
// 道具：剪刀（拆表的比喻），刀刃朝右；(x,y) 是支點
function scissorsProp(x, y, color = '#8A5A7A', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="28" cy="-7" rx="28" ry="5" transform="rotate(-14 28 -7)" fill="#A39C92"/>
    <ellipse cx="28" cy="6" rx="28" ry="5" transform="rotate(12 28 6)" fill="#B9B2A7"/>
    <path d="M14 -9 L 40 -15" stroke="#D6D0C6" stroke-width="2" stroke-linecap="round"/>
    <circle cx="2" cy="0" r="3.6" fill="#6E675E"/>
    <circle cx="-14" cy="-10" r="10" fill="${color}"/><circle cx="-14" cy="-10" r="4.5" fill="#EFE4CF"/>
    <circle cx="-14" cy="11" r="10" fill="${color}"/><circle cx="-14" cy="11" r="4.5" fill="#EFE4CF"/>
  </g>`;
}

// 道具：一張紙條（寫著地址的示意，線條代替文字），給 hold 姿勢用
function slipProp(x, y, color = '#F6E7C8', mark = '#B5523B', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s}) rotate(-6)">
    <rect x="-26" y="-30" width="52" height="40" rx="5" fill="${color}"/>
    <rect x="-17" y="-20" width="34" height="6" rx="3" fill="#D9C29A"/>
    <rect x="-17" y="-8" width="22" height="6" rx="3" fill="${mark}"/>
  </g>`;
}

// 情境小物：兩張地址不同的紙條＋困惑的問號（問號是畫的形狀，不是文字）
function addressSlips(color = '#8A5A7A', soft = '#EBD5E2') {
  const slip = (tx, ty, r, fill, mark) => `<g transform="translate(${tx} ${ty}) rotate(${r})">
    <rect x="-30" y="-36" width="60" height="72" rx="6" fill="${fill}"/>
    <rect x="-20" y="-22" width="40" height="7" rx="3.5" fill="#D9C29A"/>
    <rect x="-20" y="-8" width="30" height="7" rx="3.5" fill="${mark}"/>
    <rect x="-20" y="6" width="36" height="7" rx="3.5" fill="#E8DABD"/>
    <circle cx="16" cy="24" r="3" fill="#D9C29A"/><circle cx="8" cy="24" r="3" fill="#D9C29A"/></g>`;
  return svgWrap('0 0 170 120', `
    ${slip(44, 66, -10, '#F6E7C8', '#9A8A6A')}
    ${slip(104, 62, 9, soft, '#B5523B')}
    <path d="M140 16 C 140 4, 162 4, 162 16 C 162 26, 151 26, 151 36" stroke="${color}" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <circle cx="151" cy="48" r="4" fill="${color}"/>`);
}

// 情境小物：一張小表被剪成兩半，中間是剪開的虛線
function cutTable(color = '#8A5A7A', soft = '#EBD5E2') {
  const piece = (x, y, w, rows, head) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${18 + rows * 16}" rx="7" fill="#FBF6EA"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="18" rx="7" fill="${head}"/><rect x="${x}" y="${y + 10}" width="${w}" height="8" fill="${head}"/>`;
    for (let i = 0; i < rows; i++) s += `<rect x="${x + 8}" y="${y + 25 + i * 16}" width="${w - 16}" height="7" rx="3.5" fill="#E2D3B4"/>`;
    return s;
  };
  return svgWrap('0 0 200 110', `
    <g transform="rotate(-5 50 60)">${piece(14, 20, 70, 4, color)}</g>
    <g transform="rotate(6 150 60)">${piece(118, 26, 62, 3, soft)}</g>
    <path d="M100 6 L 100 104" stroke="${color}" stroke-width="3" stroke-dasharray="6 7" stroke-linecap="round"/>`);
}

// 情境小物：分類收納盒，每格只放一樣東西（毛線球、鑰匙、小魚）
function sortBox(color = '#8A5A7A', soft = '#EBD5E2') {
  return svgWrap('0 0 210 130', `
    <circle cx="44" cy="58" r="20" fill="#D9654B"/>
    <path d="M30 52 Q 44 60, 58 52 M28 62 Q 44 72, 60 62" stroke="#EE9A82" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <g transform="translate(86 52) rotate(-25)">${keyProp(0, 0, '#E0A82A', 0.6)}</g>
    <g transform="translate(168 56)">
      <ellipse cx="0" cy="0" rx="22" ry="11" fill="#7C93A6"/>
      <path d="M18 0 L 32 -10 L 32 10 Z" fill="#7C93A6"/>
      <circle cx="-11" cy="-2" r="2.6" fill="#1F2A44"/>
      <path d="M-2 -5 Q 4 0, -2 5 M6 -6 Q 12 0, 6 6" stroke="#A9BBCB" stroke-width="2" fill="none" stroke-linecap="round"/></g>
    <rect x="6" y="66" width="198" height="56" rx="10" fill="${color}"/>
    <rect x="72" y="66" width="6" height="56" fill="${soft}"/>
    <rect x="138" y="66" width="6" height="56" fill="${soft}"/>
    <path d="M18 104 L 54 104 M90 104 L 120 104 M156 104 L 190 104" stroke="${soft}" stroke-width="3" stroke-linecap="round" opacity=".7"/>
    <circle cx="30" cy="84" r="3" fill="${soft}"/><circle cx="100" cy="84" r="3" fill="${soft}"/><circle cx="170" cy="84" r="3" fill="${soft}"/>`);
}

// 小裝飾：小魚乾
function fishSnack(color = '#7C93A6') {
  return svgWrap('0 0 70 34', `
    <ellipse cx="28" cy="17" rx="22" ry="11" fill="${color}"/>
    <path d="M46 17 L 64 5 L 64 29 Z" fill="${color}"/>
    <circle cx="16" cy="15" r="2.6" fill="#1F2A44"/>
    <path d="M26 11 Q 32 17, 26 23 M34 10 Q 40 17, 34 24" stroke="#A9BBCB" stroke-width="2" fill="none" stroke-linecap="round"/>`);
}

// 小裝飾：剪開的虛線，尾端一把小剪刀
function cutLine(color = '#8A5A7A') {
  return svgWrap('0 0 170 44', `
    <path d="M6 30 C 40 8, 80 36, 122 18" stroke="${color}" stroke-width="3" stroke-dasharray="6 7" fill="none" stroke-linecap="round"/>
    <g transform="rotate(-18 146 18)">${scissorsProp(140, 18, color, 0.55)}</g>`);
}

// ===== 003 MySQL 與 MariaDB 新增道具（無描邊、套顆粒） =====
// 道具：分岔的樹枝（fork 的比喻），給 hold 姿勢用；(x,y) 是握的位置
function branchProp(x, y, color = '#3E7C8C', soft = '#CFE3E6', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 22 L 0 -8" stroke="#8A6A48" stroke-width="7" stroke-linecap="round"/>
    <path d="M0 -6 C -4 -22, -16 -30, -22 -44" stroke="#8A6A48" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <path d="M0 -6 C 4 -22, 16 -30, 22 -44" stroke="#8A6A48" stroke-width="5.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="-24" cy="-52" rx="9" ry="14" transform="rotate(-20 -24 -52)" fill="${color}"/>
    <ellipse cx="24" cy="-52" rx="9" ry="14" transform="rotate(20 24 -52)" fill="${soft}"/>
    <path d="M-24 -62 L -24 -42" stroke="#7FB0BB" stroke-width="1.6" stroke-linecap="round" transform="rotate(-20 -24 -52)"/>
    <path d="M24 -62 L 24 -42" stroke="#9FC3C9" stroke-width="1.6" stroke-linecap="round" transform="rotate(20 24 -52)"/>
  </g>`;
}

// 情境小物：兩個空白名牌（名字彩蛋 My、Maria 的示意，名字寫在 HTML 文字層）
function nameTags(color = '#3E7C8C', soft = '#CFE3E6') {
  const tag = (tx, ty, r, fill, line) => `<g transform="translate(${tx} ${ty}) rotate(${r})">
    <path d="M0 -40 L 0 -24" stroke="#B9A47E" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="-30" y="-24" width="60" height="44" rx="10" fill="${fill}"/>
    <circle cx="0" cy="-15" r="4" fill="#FBF6EA"/>
    <rect x="-18" y="-3" width="36" height="7" rx="3.5" fill="${line}"/>
    <rect x="-12" y="9" width="24" height="5" rx="2.5" fill="${line}" opacity=".7"/></g>`;
  return svgWrap('0 0 170 100', `
    <path d="M10 14 C 60 30, 110 30, 160 14" stroke="#B9A47E" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    ${tag(52, 64, -8, color, '#8FB9C2')}
    ${tag(120, 62, 7, soft, '#FBF6EA')}
    <path d="M86 70 C 80 62, 84 56, 88 60 C 92 56, 96 62, 88 72 Z" fill="#E9978A"/>`);
}

// 情境小物：對話框（語言）指向一個小盒子（軟體），線條代替文字
function langToBox(color = '#3E7C8C', soft = '#CFE3E6') {
  return svgWrap('0 0 190 110', `
    <path d="M10 18 Q 10 8, 20 8 L 86 8 Q 96 8, 96 18 L 96 50 Q 96 60, 86 60 L 44 60 L 30 74 L 32 60 L 20 60 Q 10 60, 10 50 Z" fill="${soft}"/>
    <rect x="22" y="20" width="50" height="7" rx="3.5" fill="${color}"/>
    <rect x="22" y="34" width="36" height="7" rx="3.5" fill="#FBF6EA"/>
    <path d="M104 46 L 120 54" stroke="${color}" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>
    <rect x="124" y="44" width="58" height="52" rx="9" fill="${color}"/>
    <rect x="132" y="54" width="42" height="8" rx="4" fill="#7FB0BB"/>
    <rect x="132" y="68" width="42" height="8" rx="4" fill="#7FB0BB"/>
    <circle cx="138" cy="86" r="3" fill="${soft}"/><circle cx="148" cy="86" r="3" fill="${soft}"/>`);
}

// 情境小物：兩塊拼得起來的拼圖（相容），中間留一點縫
function puzzlePair(color = '#3E7C8C', soft = '#CFE3E6') {
  return svgWrap('0 0 150 90', `
    <g transform="rotate(-6 40 46)">
      <path d="M8 16 L 60 16 L 60 34 C 74 30, 74 58, 60 54 L 60 76 L 8 76 Z" fill="${color}"/>
      <circle cx="24" cy="32" r="3" fill="#7FB0BB"/><circle cx="34" cy="60" r="3" fill="#7FB0BB"/></g>
    <g transform="rotate(5 110 46)">
      <path d="M80 16 L 140 16 L 140 76 L 80 76 L 80 56 C 94 60, 94 30, 80 34 Z" fill="${soft}"/>
      <circle cx="120" cy="32" r="3" fill="#FBF6EA"/><circle cx="112" cy="60" r="3" fill="#FBF6EA"/></g>`);
}

// 道具：一個小盒子（軟體的比喻），給 hold 姿勢用；(x,y) 是盒子中心
function softBoxProp(x, y, color = '#3E7C8C', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-28" y="-24" width="56" height="48" rx="9" fill="${color}"/>
    <rect x="-20" y="-14" width="40" height="8" rx="4" fill="#7FB0BB"/>
    <rect x="-20" y="0" width="40" height="8" rx="4" fill="#7FB0BB"/>
    <circle cx="-14" cy="16" r="3" fill="#CFE3E6"/><circle cx="-4" cy="16" r="3" fill="#CFE3E6"/></g>`;
}

// 小裝飾：對話框（語言的比喻），線條代替文字
function speechBubble(color = '#CFE3E6', line = '#3E7C8C') {
  return svgWrap('0 0 110 80', `
    <path d="M8 16 Q 8 6, 18 6 L 92 6 Q 102 6, 102 16 L 102 48 Q 102 58, 92 58 L 42 58 L 26 74 L 28 58 L 18 58 Q 8 58, 8 48 Z" fill="${color}"/>
    <rect x="22" y="18" width="56" height="8" rx="4" fill="${line}"/>
    <rect x="22" y="34" width="38" height="8" rx="4" fill="#FBF6EA"/>`);
}

// ===== 004 ERD、RM、DB 的差別 新增道具（無描邊、套顆粒） =====
// 道具：攤開的藍圖捲軸，上面用淺色畫小長方形與菱形（ERD 的比喻），給 hold 姿勢用；(x,y) 是中心
function blueprintProp(x, y, color = '#4F7CA8', soft = '#D3E0EC', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <rect x="-36" y="-26" width="72" height="52" rx="4" fill="${color}"/>
    <rect x="-42" y="-29" width="10" height="58" rx="5" fill="#3A5F84"/>
    <rect x="32" y="-29" width="10" height="58" rx="5" fill="#3A5F84"/>
    <rect x="-27" y="-9" width="15" height="11" rx="1.5" fill="${soft}"/>
    <path d="M0 -11 L 10 -3.5 L 0 4 L -10 -3.5 Z" fill="${soft}"/>
    <rect x="13" y="-9" width="15" height="11" rx="1.5" fill="${soft}"/>
    <path d="M-12 -3.5 L -10 -3.5 M10 -3.5 L 13 -3.5" stroke="${soft}" stroke-width="2"/>
    <path d="M-26 14 L 26 14 M-26 20 L 8 20" stroke="#7FA3C6" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="-26" cy="-19" r="1.8" fill="#7FA3C6"/><circle cx="26" cy="-19" r="1.8" fill="#7FA3C6"/></g>`;
}

// 情境小物：ERD 積木（兩塊長方形、中間一塊菱形），只有形狀不寫字
function erdBlocks(color = '#4F7CA8', soft = '#D3E0EC') {
  return svgWrap('0 0 200 96', `
    <rect x="6" y="30" width="52" height="38" rx="5" fill="${color}"/>
    <path d="M16 44 L 46 44 M16 54 L 36 54" stroke="#7FA3C6" stroke-width="3" stroke-linecap="round"/>
    <rect x="58" y="46" width="14" height="6" fill="#B9A47E"/>
    <path d="M100 18 L 130 49 L 100 80 L 70 49 Z" fill="${soft}"/>
    <circle cx="100" cy="49" r="4" fill="${color}"/>
    <rect x="128" y="46" width="14" height="6" fill="#B9A47E"/>
    <rect x="142" y="30" width="52" height="38" rx="5" fill="${color}"/>
    <path d="M152 44 L 182 44 M152 54 L 172 54" stroke="#7FA3C6" stroke-width="3" stroke-linecap="round"/>
    <circle cx="186" cy="20" r="3" fill="${color}"/><circle cx="14" cy="82" r="3" fill="${soft}"/>`);
}

// 情境小物：兩張疊起來的表格紙（表格結構的比喻），線條代替文字
function schemaSheets(color = '#4F7CA8', soft = '#D3E0EC') {
  const sheet = (tx, ty, r, head, cell) => `<g transform="translate(${tx} ${ty}) rotate(${r})">
    <rect x="-46" y="-30" width="92" height="62" rx="6" fill="${cell}"/>
    <rect x="-46" y="-30" width="92" height="16" rx="6" fill="${head}"/>
    <rect x="-46" y="-20" width="92" height="6" fill="${head}"/>
    <path d="M-15 -10 L -15 28 M16 -10 L 16 28" stroke="#FBF6EA" stroke-width="3"/>
    <path d="M-38 2 L -22 2 M-8 2 L 8 2 M24 2 L 38 2 M-38 16 L -24 16 M-8 16 L 4 16 M24 16 L 34 16" stroke="#9DB7D1" stroke-width="3" stroke-linecap="round"/></g>`;
  return svgWrap('0 0 180 120', `
    ${sheet(70, 52, -7, '#3A5F84', soft)}
    ${sheet(110, 70, 5, color, soft)}
    <circle cx="16" cy="104" r="3.5" fill="${color}"/><circle cx="168" cy="14" r="3" fill="${soft}"/>`);
}

// 情境小物：資料庫圓柱，上方一張小資料列紙片正要放進去（存資料的比喻）
function dbCylinder(color = '#4F7CA8', soft = '#D3E0EC') {
  return svgWrap('0 0 110 130', `
    <rect x="14" y="44" width="82" height="70" fill="${color}"/>
    <ellipse cx="55" cy="114" rx="41" ry="12" fill="${color}"/>
    <path d="M14 68 Q 55 84, 96 68 M14 92 Q 55 108, 96 92" stroke="#7FA3C6" stroke-width="3" fill="none"/>
    <ellipse cx="55" cy="44" rx="41" ry="12" fill="#7FA3C6"/>
    <ellipse cx="55" cy="44" rx="28" ry="7" fill="#3A5F84"/>
    <g transform="translate(62 16) rotate(-12)">
      <rect x="-22" y="-9" width="44" height="18" rx="3" fill="${soft}"/>
      <path d="M-14 0 L -4 0 M4 0 L 14 0" stroke="${color}" stroke-width="3" stroke-linecap="round"/></g>
    <circle cx="26" cy="100" r="3" fill="${soft}"/><circle cx="84" cy="58" r="2.5" fill="${soft}"/>`);
}

// 小裝飾：鉛筆
function pencil(body = '#E9B44C') {
  return svgWrap('0 0 130 32', `
    <rect x="22" y="8" width="84" height="16" fill="${body}"/>
    <path d="M28 13 L 100 13" stroke="#F3CF7E" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="106" y="8" width="10" height="16" fill="#BFA77C"/>
    <rect x="116" y="8" width="10" height="16" rx="4" fill="#E9978A"/>
    <path d="M22 8 L 4 16 L 22 24 Z" fill="#E8CFA0"/>
    <path d="M9.5 13.5 L 4 16 L 9.5 18.5 Z" fill="#1F2A44"/>`);
}

// ===== 005 ERD 要怎麼畫 =====
// 道具：布丁手拿的大鉛筆（主色筆桿），給 puddingOpts('hold', {prop}) 用
function pencilProp(x, y, color = '#5E8C4A', soft = '#D6E4CC', s = 1) {
  return `<g transform="translate(${x} ${y}) rotate(-24) scale(${s})">
    <rect x="-46" y="-8" width="80" height="16" fill="${color}"/>
    <path d="M-40 -2.5 L 28 -2.5" stroke="${soft}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="-30" cy="3.5" r="1.6" fill="${soft}"/><circle cx="18" cy="3.5" r="1.6" fill="${soft}"/>
    <rect x="34" y="-8" width="9" height="16" fill="#BFA77C"/>
    <rect x="43" y="-8" width="10" height="16" rx="4" fill="#E9978A"/>
    <path d="M-46 -8 L -64 0 L -46 8 Z" fill="#E8CFA0"/>
    <path d="M-58.5 -2.5 L -64 0 L -58.5 2.5 Z" fill="#1F2A44"/></g>`;
}

// 情境小物：一張畫了 ERD 草圖的紙（矩形、菱形、矩形，上方一個橢圓），只有形狀不寫字
function erdSketch(color = '#5E8C4A', soft = '#D6E4CC') {
  return svgWrap('0 0 190 124', `
    <g transform="rotate(-4 95 62)">
      <rect x="10" y="12" width="170" height="102" rx="8" fill="${soft}"/>
      <rect x="10" y="12" width="170" height="14" rx="7" fill="${color}" opacity=".35"/>
      <ellipse cx="44" cy="46" rx="20" ry="10" fill="#FFFDF8"/>
      <rect x="42.5" y="56" width="3" height="12" fill="${color}"/>
      <rect x="22" y="68" width="44" height="26" rx="3" fill="${color}"/>
      <rect x="66" y="79.5" width="16" height="3" fill="${color}"/>
      <path d="M100 63 L 118 81 L 100 99 L 82 81 Z" fill="#FFFDF8"/>
      <rect x="118" y="77" width="12" height="3" fill="${color}"/>
      <rect x="118" y="83" width="12" height="3" fill="${color}"/>
      <rect x="130" y="68" width="40" height="26" rx="3" fill="${color}"/>
      <circle cx="166" cy="40" r="3" fill="${color}"/><circle cx="150" cy="48" r="2" fill="#FFFDF8"/>
    </g>`);
}

// 情境圖：背面的布丁站在小白板前，舉手拿鉛筆畫 ERD（左單線、菱形、右雙線），只有形狀不寫字
// 板子、淡色圓形、布丁、鉛筆放在同一個 SVG，筆尖才會準確落在板子的連線上
function drawingScene(color = '#5E8C4A', soft = '#D6E4CC', uid = 'ds') {
  const board = `
    <rect x="22" y="14" width="236" height="120" rx="8" fill="#EFE4CF"/>
    <rect x="22" y="14" width="236" height="12" rx="6" fill="#D9C9A6"/>
    <rect x="34" y="38" width="46" height="26" rx="3" fill="${color}"/>
    <rect x="80" y="49.5" width="24" height="3" fill="${color}"/>
    <path d="M120 35 L 136 51 L 120 67 L 104 51 Z" fill="#FFFDF8"/>
    <rect x="136" y="46" width="34" height="3" fill="${color}"/>
    <rect x="136" y="54" width="34" height="3" fill="${color}"/>
    <rect x="170" y="38" width="46" height="26" rx="3" fill="${color}"/>
    <circle cx="240" cy="40" r="3" fill="${color}"/><circle cx="232" cy="110" r="2.5" fill="${soft}"/>
    <rect x="70" y="134" width="8" height="40" fill="#D9C9A6"/><rect x="204" y="134" width="8" height="40" fill="#D9C9A6"/>`;
  const cat = `<g transform="translate(90 40) scale(.95)">${catSVG('back', { draw: true, uid })}</g>`;
  const pen = `<g transform="rotate(88 112 92)">${pencilProp(112, 92, color, soft, .8)}</g>`;
  return svgWrap('0 0 300 300', `${board}<circle cx="185" cy="185" r="96" fill="${soft}"/>${cat}${pen}`);
}
