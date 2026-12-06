// 005 ERD 要怎麼畫 手機海報：主色同主題圖卡（鉛筆綠）
const TOPIC = { color: '#5E8C4A', soft: '#D6E4CC' };
const PLACEMENT = {
  '9x16': [
    ['.card', () => puddingOpts('hold', { prop: pencilProp(100, 172, TOPIC.color, TOPIC.soft, 1), paws: [[76,184],[122,164]], uid: 'ph', bg: TOPIC.soft }), 'left:200px; top:500px; width:680px; transform:rotate(-3deg)'],
    ['.card', () => erdSketch(TOPIC.color, TOPIC.soft), 'left:50px; top:540px; width:230px; transform:rotate(-8deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:110px; top:520px; width:100px'],
    ['.card', () => sparkles('#C95C44'), 'left:90px; top:1000px; width:80px'],
    ['.card', () => puddingOpts('side', { point: true, uid: 'pp' }), 'left:80px; top:1290px; width:200px; transform:rotate(-4deg)'],
    ['.card', () => pencil(), 'left:300px; top:1440px; width:170px; transform:rotate(-10deg)'],
    ['.card', () => yarnBall(), 'right:110px; top:1300px; width:110px; transform:rotate(5deg)'],
    ['.card', () => heart(), 'left:520px; top:1400px; width:46px; transform:rotate(-14deg)'],
  ],
};
