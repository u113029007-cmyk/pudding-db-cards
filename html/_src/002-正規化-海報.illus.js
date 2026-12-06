// 002 正規化 手機海報：主色同主題圖卡（梅紫）
const TOPIC = { color: '#8A5A7A', soft: '#EBD5E2' };
const PLACEMENT = {
  '9x16': [
    ['.card', () => puddingOpts('hold', { prop: `<g transform="rotate(-22 114 170)">${scissorsProp(116, 170, TOPIC.color, .9)}</g>`, paws: [[90,160],[96,190]], uid: 'ph', bg: TOPIC.soft }), 'left:200px; top:470px; width:680px; transform:rotate(-3deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:90px; top:560px; width:110px'],
    ['.card', () => sparkles('#C95C44'), 'left:90px; top:980px; width:80px'],
    ['.card', () => cutTable(TOPIC.color, TOPIC.soft), 'left:60px; top:560px; width:190px; transform:rotate(-8deg)'],
    ['.card', () => sortBox(TOPIC.color, TOPIC.soft), 'right:60px; top:1210px; width:220px; transform:rotate(6deg)'],
    ['.card', () => fishSnack(), 'right:120px; top:760px; width:100px; transform:rotate(16deg)'],
    ['.card', () => pudding('point', '', 'pp'), 'left:80px; top:1300px; width:200px; transform:rotate(-4deg)'],
    ['.card', () => yarnBall(), 'left:330px; top:1420px; width:100px; transform:rotate(-12deg)'],
    ['.card', () => heart(), 'left:460px; top:1460px; width:46px; transform:rotate(-14deg)'],
  ],
};
