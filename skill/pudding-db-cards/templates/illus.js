// NNN 主題：第 ③ 階段插圖擺放
// 主題主色：（寫顏色名稱與選它的理由）
const TOPIC = { color: '#C48A10', soft: '#F4DFA6' };

// [放進哪個元素, 插圖函式, 位置樣式]
// 規則：插圖只能放在自己那張卡片裡的空白處，不可蓋到文字或圖表。
const PLACEMENT = {
  a4: [
    ['.card', () => pudding('wave', '', 'h'), 'right:72px; top:40px; width:118px; transform:rotate(4deg)'],
    ['.card', () => yarnBall(), 'right:178px; top:118px; width:58px; transform:rotate(-10deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:34px; width:46px'],
    ['.point:nth-of-type(1)', () => pudding('stand', '', 'p1'), 'right:34px; bottom:2px; width:80px'],
    ['.point:nth-of-type(2)', () => heart(), 'right:130px; bottom:30px; width:18px'],
    ['.point:nth-of-type(3)', () => pudding('point', '', 'p3'), 'right:24px; bottom:4px; width:100px'],
    ['.sources', () => paws(), 'right:6px; top:-30px; width:96px'],
  ],
  '16x9': [],
  '9x16': [],
};
