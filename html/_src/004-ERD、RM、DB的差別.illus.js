// 004 ERD、RM、DB 的差別：第 ③ 階段插圖擺放
// 主題主色：灰藍（設計藍圖的意象，使用者同意）
const TOPIC = { color: '#4F7CA8', soft: '#D3E0EC' };
document.documentElement.style.setProperty('--topic-ink', '#3A5F84');

// 布丁拿藍圖捲軸
const P_BLUEPRINT = (uid) => puddingOpts('hold', { prop: blueprintProp(100, 176, TOPIC.color, TOPIC.soft, .95), paws: [[64,176],[136,176]], uid, bg: TOPIC.soft });

const PLACEMENT = {
  a4: [
    ['.card', () => pudding('wave', '', 'h'), 'right:72px; top:36px; width:118px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:30px; width:46px'],
    ['.card', () => yarnBall(), 'right:22px; top:150px; width:40px; transform:rotate(-10deg)'],
    ['.point:nth-of-type(1)', () => erdBlocks(TOPIC.color, TOPIC.soft), 'right:150px; bottom:14px; width:130px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => P_BLUEPRINT('p1'), 'right:26px; bottom:4px; width:92px; transform:rotate(3deg)'],
    ['.point:nth-of-type(2)', () => schemaSheets(TOPIC.color, TOPIC.soft), 'right:150px; bottom:12px; width:110px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(2)', () => pudding('point', '', 'p2', TOPIC.soft), 'right:34px; bottom:4px; width:88px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => dbCylinder(TOPIC.color, TOPIC.soft), 'right:34px; bottom:10px; width:50px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(3)', () => heart(), 'right:100px; bottom:22px; width:18px; transform:rotate(10deg)'],
    ['.sources', () => paws(), 'right:6px; top:-28px; width:90px'],
  ],
  '16x9': [
    ['.card', () => pudding('wave', '', 'h'), 'right:150px; top:40px; width:150px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:96px; top:40px; width:70px'],
    ['.card', () => yarnBall(), 'right:320px; top:150px; width:80px; transform:rotate(-10deg)'],
    ['.card', () => pencil(), 'right:430px; top:200px; width:150px; transform:rotate(-8deg)'],
    ['.point:nth-of-type(1)', () => P_BLUEPRINT('p1'), 'right:18px; bottom:10px; width:110px; transform:rotate(3deg)'],
    ['.point:nth-of-type(2)', () => pudding('point', '', 'p2', TOPIC.soft), 'right:200px; top:-112px; width:130px; transform:rotate(4deg)'],
    ['.point:nth-of-type(2)', () => schemaSheets(TOPIC.color, TOPIC.soft), 'right:18px; bottom:14px; width:110px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => pudding('stand', '', 'p3', TOPIC.soft), 'right:30px; top:-100px; width:120px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(3)', () => dbCylinder(TOPIC.color, TOPIC.soft), 'right:30px; bottom:16px; width:74px; transform:rotate(-4deg)'],
    ['.sources', () => paws(), 'right:10px; top:-40px; width:110px'],
  ],
  '9x16': [
    ['.card', () => pudding('wave', '', 'h'), 'right:56px; top:56px; width:150px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:50px; width:70px'],
    ['.card', () => yarnBall(), 'right:36px; top:236px; width:54px; transform:rotate(-10deg)'],
    ['.point:nth-of-type(1)', () => P_BLUEPRINT('p1'), 'right:30px; bottom:4px; width:120px; transform:rotate(3deg)'],
    ['.point:nth-of-type(1)', () => erdBlocks(TOPIC.color, TOPIC.soft), 'left:30px; bottom:20px; width:150px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(2)', () => pudding('point', '', 'p2', TOPIC.soft), 'right:36px; bottom:8px; width:112px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(2)', () => schemaSheets(TOPIC.color, TOPIC.soft), 'left:34px; bottom:20px; width:130px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => pudding('stand', '', 'p3', TOPIC.soft), 'right:36px; bottom:8px; width:112px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => dbCylinder(TOPIC.color, TOPIC.soft), 'left:40px; bottom:20px; width:80px; transform:rotate(-4deg)'],
    ['.sources', () => paws(), 'right:10px; top:-36px; width:110px'],
  ],
};
