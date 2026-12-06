// 004 ERD、RM、DB 的差別 手機海報：主色同主題圖卡（灰藍）
const TOPIC = { color: '#4F7CA8', soft: '#D3E0EC' };
const PLACEMENT = {
  '9x16': [
    ['.card', () => puddingOpts('hold', { prop: blueprintProp(100, 176, TOPIC.color, TOPIC.soft, .95), paws: [[64,176],[136,176]], uid: 'ph', bg: TOPIC.soft }), 'left:200px; top:500px; width:680px; transform:rotate(-3deg)'],
    ['.card', () => erdBlocks(TOPIC.color, TOPIC.soft), 'left:60px; top:560px; width:220px; transform:rotate(-8deg)'],
    ['.card', () => schemaSheets(TOPIC.color, TOPIC.soft), 'right:60px; top:620px; width:200px; transform:rotate(6deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:110px; top:520px; width:100px'],
    ['.card', () => sparkles('#C95C44'), 'left:90px; top:1000px; width:80px'],
    ['.card', () => pudding('point', '', 'pp'), 'left:80px; top:1290px; width:200px; transform:rotate(-4deg)'],
    ['.card', () => pencil(), 'left:300px; top:1440px; width:170px; transform:rotate(-10deg)'],
    ['.card', () => dbCylinder(TOPIC.color, TOPIC.soft), 'right:80px; top:1230px; width:170px; transform:rotate(5deg)'],
    ['.card', () => heart(), 'left:520px; top:1400px; width:46px; transform:rotate(-14deg)'],
  ],
};
