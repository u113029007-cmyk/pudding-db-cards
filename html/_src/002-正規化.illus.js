// 002 正規化：第 ③ 階段插圖擺放
// 主題主色：梅紫（使用者指定）
const TOPIC = { color: '#8A5A7A', soft: '#EBD5E2' };
document.documentElement.style.setProperty('--topic-ink', '#6A3F5C');

// 布丁拿剪刀、拿紙條（hold 姿勢的道具與手掌位置）
const P_SCISSORS = () => puddingOpts('hold', { prop: `<g transform="rotate(-22 114 170)">${scissorsProp(116, 170, TOPIC.color, .9)}</g>`, paws: [[90,160],[96,190]], uid: 'sc', bg: TOPIC.soft });
const P_SLIP = () => puddingOpts('hold', { prop: slipProp(110, 168), paws: [[88,176],[132,172]], uid: 'sl', bg: TOPIC.soft });

// 每個尺寸的擺放：[放進哪個元素, 插圖, 位置樣式]
const PLACEMENT = {
  a4: [
    ['.card', () => pudding('wave', '', 'h'), 'right:72px; top:36px; width:118px; transform:rotate(4deg)'],
    ['.card', () => yarnBall(), 'right:190px; top:96px; width:54px; transform:rotate(-10deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:30px; width:46px'],
    ['.card', () => fishSnack(), 'right:250px; top:52px; width:50px; transform:rotate(12deg)'],
    // 重點 1：拿著寫錯地址的紙條，旁邊兩張地址不同的紙條
    ['.point:nth-of-type(1)', P_SLIP, 'right:36px; bottom:2px; width:82px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => addressSlips(TOPIC.color, TOPIC.soft), 'right:160px; bottom:16px; width:118px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(1)', () => heart(), 'right:296px; bottom:40px; width:18px; transform:rotate(12deg)'],
    // 重點 2：拿剪刀，旁邊一張被剪開的表
    ['.point:nth-of-type(2)', P_SCISSORS, 'right:40px; bottom:4px; width:96px; transform:rotate(3deg)'],
    ['.point:nth-of-type(2)', () => cutTable(TOPIC.color, TOPIC.soft), 'right:156px; bottom:18px; width:130px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(2)', () => sparkles('#D9654B'), 'right:300px; bottom:60px; width:30px'],
    // 重點 3：指著分類收納盒
    ['.point:nth-of-type(3)', () => pudding('point', '', 'p3', TOPIC.soft), 'right:196px; bottom:6px; width:84px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => sortBox(TOPIC.color, TOPIC.soft), 'right:30px; bottom:16px; width:150px; transform:rotate(2deg)'],
    ['.sources', () => paws(), 'right:6px; top:-28px; width:90px'],
  ],
  '16x9': [
    ['.card', () => pudding('wave', '', 'h'), 'right:150px; top:40px; width:150px; transform:rotate(4deg)'],
    ['.card', () => yarnBall(), 'right:320px; top:150px; width:80px; transform:rotate(-10deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:96px; top:40px; width:70px'],
    ['.card', () => sortBox(TOPIC.color, TOPIC.soft), 'right:440px; top:96px; width:210px; transform:rotate(-3deg)'],
    ['.card', () => fishSnack(), 'right:700px; top:70px; width:66px; transform:rotate(14deg)'],
    // 重點 1
    ['.point:nth-of-type(1)', P_SLIP, 'right:14px; bottom:44px; width:136px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => addressSlips(TOPIC.color, TOPIC.soft), 'right:14px; top:14px; width:96px; transform:rotate(5deg)'],
    // 重點 2：拿剪刀的布丁從上緣探頭
    ['.point:nth-of-type(2)', P_SCISSORS, 'right:210px; top:-106px; width:132px; transform:rotate(4deg)'],
    ['.point:nth-of-type(2)', () => cutLine(TOPIC.color), 'right:24px; bottom:14px; width:150px'],
    ['.point:nth-of-type(2)', () => heart(), 'right:190px; bottom:22px; width:22px; transform:rotate(12deg)'],
    // 重點 3：指著說明的布丁從上緣探頭
    ['.point:nth-of-type(3)', () => pudding('point', '', 'p3', TOPIC.soft), 'right:30px; top:-100px; width:124px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(3)', () => sparkles('#D9654B'), 'right:22px; bottom:12px; width:44px'],
    ['.sources', () => paws(), 'right:10px; top:-40px; width:110px'],
  ],
  '9x16': [
    ['.card', () => pudding('wave', '', 'h'), 'right:80px; top:56px; width:170px; transform:rotate(4deg)'],
    ['.card', () => yarnBall(), 'right:270px; top:180px; width:72px; transform:rotate(-10deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:50px; width:70px'],
    ['.card', () => fishSnack(), 'right:360px; top:90px; width:66px; transform:rotate(12deg)'],
    // 重點 1
    ['.point:nth-of-type(1)', P_SLIP, 'right:30px; bottom:10px; width:140px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => addressSlips(TOPIC.color, TOPIC.soft), 'left:40px; bottom:24px; width:150px; transform:rotate(-4deg)'],
    // 重點 2
    ['.point:nth-of-type(2)', P_SCISSORS, 'right:30px; bottom:8px; width:140px; transform:rotate(3deg)'],
    ['.point:nth-of-type(2)', () => cutTable(TOPIC.color, TOPIC.soft), 'left:30px; bottom:30px; width:150px; transform:rotate(-3deg)'],
    // 重點 3
    ['.point:nth-of-type(3)', () => pudding('point', '', 'p3', TOPIC.soft), 'right:40px; bottom:8px; width:130px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => sortBox(TOPIC.color, TOPIC.soft), 'left:24px; bottom:24px; width:170px; transform:rotate(2deg)'],
    ['.sources', () => paws(), 'right:10px; top:-36px; width:110px'],
  ],
};
