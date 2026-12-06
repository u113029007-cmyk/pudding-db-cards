// 001 主鍵與外鍵 手機海報：主色同主題圖卡（芥末黃）
const TOPIC = { color: '#C48A10', soft: '#F4DFA6' };
const PLACEMENT = {
  '9x16': [
    ['.card', () => puddingOpts('hold', {prop: keyProp(92,146,'#E0A82A',1.25), paws: [[92,158],[128,152]], uid:'ph', bg: TOPIC.soft}), 'left:200px; top:500px; width:680px; transform:rotate(-3deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:90px; top:520px; width:110px'],
    ['.card', () => sparkles('#C95C44'), 'left:90px; top:1000px; width:80px'],
    ['.card', () => miniKey(), 'left:80px; top:600px; width:120px; transform:rotate(-26deg)'],
    ['.card', () => miniKey('#C95C44'), 'right:80px; top:1180px; width:100px; transform:rotate(18deg)'],
    ['.card', () => yarnBall(), 'right:130px; top:1300px; width:120px; transform:rotate(-12deg)'],
    ['.card', () => heart(), 'left:140px; top:1320px; width:48px; transform:rotate(-14deg)'],
  ],
};
