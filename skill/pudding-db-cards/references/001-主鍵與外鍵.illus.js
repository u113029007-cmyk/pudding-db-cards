// 001 主鍵與外鍵：第 ③ 階段插圖擺放
// 主題主色：芥末黃（對應布丁手上的鑰匙＝主鍵）
const TOPIC = { color: '#C48A10', soft: '#F4DFA6' };

// 每個尺寸的擺放：[放進哪個元素, 插圖, 位置樣式]
const PLACEMENT = {
  a4: [
    ['.card', () => pudding('wave', '', 'h'), 'right:72px; top:40px; width:118px; transform:rotate(4deg)'],
    ['.card', () => yarnBall(), 'right:178px; top:118px; width:58px; transform:rotate(-10deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:34px; width:46px'],
    ['.point:nth-of-type(1)', () => puddingOpts('hold', {prop: keyProp(92,146,'#E0A82A',1.25), paws: [[92,158],[128,152]], uid:'k', bg: TOPIC.soft}), 'right:34px; bottom:2px; width:80px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(1)', () => miniKey(), 'right:26px; top:14px; width:44px; transform:rotate(-20deg)'],
    ['.point:nth-of-type(1)', () => heart(), 'right:130px; bottom:30px; width:18px; transform:rotate(12deg)'],
    ['.point:nth-of-type(2)', () => yarnTables(TOPIC.color, TOPIC.soft), 'right:70px; bottom:6px; width:130px; transform:rotate(3deg)'],
    ['.point:nth-of-type(2)', () => sparkles('#D9654B'), 'right:20px; bottom:20px; width:30px'],
    ['.point:nth-of-type(3)', () => guardScene(TOPIC.color, '#F3D9CF'), 'right:24px; bottom:4px; width:112px; transform:rotate(3deg)'],
    ['.point:nth-of-type(3)', () => heart('#E9978A'), 'right:160px; bottom:40px; width:18px; transform:rotate(-14deg)'],
    ['.sources', () => paws(), 'right:6px; top:-30px; width:96px'],  ],
  '16x9': [
    ['.card', () => pudding('wave', '', 'h'), 'right:150px; top:44px; width:150px; transform:rotate(4deg)'],
    ['.card', () => yarnBall(), 'right:320px; top:150px; width:80px; transform:rotate(-10deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:96px; top:40px; width:70px'],
    ['.card', () => yarnTables(TOPIC.color, TOPIC.soft), 'right:430px; top:70px; width:190px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(1)', () => puddingOpts('hold', {prop: keyProp(92,146,'#E0A82A',1.25), paws: [[92,158],[128,152]], uid:'k', bg: TOPIC.soft}), 'right:26px; bottom:40px; width:150px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => miniKey(), 'right:200px; bottom:30px; width:56px; transform:rotate(-20deg)'],
    ['.point:nth-of-type(2)', () => pudding('point', '', 'p2', TOPIC.soft), 'right:24px; top:-104px; width:130px; transform:rotate(4deg)'],
    ['.point:nth-of-type(2)', () => heart(), 'right:60px; bottom:40px; width:26px; transform:rotate(12deg)'],
    ['.point:nth-of-type(2)', () => sparkles('#D9654B'), 'left:30px; bottom:24px; width:44px'],
    ['.point:nth-of-type(3)', () => guardScene(TOPIC.color, '#F3D9CF'), 'right:12px; bottom:34px; width:146px; transform:rotate(3deg)'],
    ['.sources', () => paws(), 'right:10px; top:-44px; width:120px'],
  ],
  '9x16': [
    ['.card', () => pudding('wave', '', 'h'), 'right:80px; top:60px; width:170px; transform:rotate(4deg)'],
    ['.card', () => yarnBall(), 'right:260px; top:200px; width:76px; transform:rotate(-10deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:50px; width:70px'],
    ['.point:nth-of-type(1)', () => puddingOpts('hold', {prop: keyProp(92,146,'#E0A82A',1.25), paws: [[92,158],[128,152]], uid:'k', bg: TOPIC.soft}), 'left:40px; bottom:6px; width:130px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(1)', () => miniKey(), 'right:60px; bottom:60px; width:66px; transform:rotate(-20deg)'],
    ['.point:nth-of-type(1)', () => heart(), 'right:150px; bottom:30px; width:24px; transform:rotate(12deg)'],
    ['.point:nth-of-type(2)', () => sparkles('#D9654B'), 'left:40px; bottom:40px; width:56px'],
    ['.point:nth-of-type(2)', () => heart(), 'right:50px; bottom:40px; width:26px; transform:rotate(-10deg)'],
    ['.point:nth-of-type(3)', () => guardScene(TOPIC.color, '#F3D9CF'), 'right:24px; bottom:6px; width:150px; transform:rotate(3deg)'],
    ['.point:nth-of-type(3)', () => paws(), 'left:30px; bottom:30px; width:110px'],
  ],
};
