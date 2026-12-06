// 003 MySQL 與 MariaDB 手機海報：主色同主題圖卡（藍綠）
const TOPIC = { color: '#3E7C8C', soft: '#CFE3E6' };
const PLACEMENT = {
  '9x16': [
    ['.card', () => puddingOpts('hold', { prop: softBoxProp(116, 176, TOPIC.color, .82), paws: [[98,178],[134,178]], uid: 'ph', bg: TOPIC.soft }), 'left:200px; top:480px; width:680px; transform:rotate(-3deg)'],
    ['.card', () => speechBubble(TOPIC.soft, TOPIC.color), 'left:70px; top:560px; width:190px; transform:rotate(-8deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:90px; top:560px; width:110px'],
    ['.card', () => sparkles('#C95C44'), 'left:90px; top:980px; width:80px'],
    ['.card', () => svgWrap('-40 -80 80 110', branchProp(0, 0, TOPIC.color, TOPIC.soft, 1)), 'right:120px; top:760px; width:90px; transform:rotate(14deg)'],
    ['.card', () => pudding('point', '', 'pp'), 'left:80px; top:1300px; width:200px; transform:rotate(-4deg)'],
    ['.card', () => yarnBall(), 'left:330px; top:1420px; width:100px; transform:rotate(-12deg)'],
    ['.card', () => heart(), 'left:460px; top:1460px; width:46px; transform:rotate(-14deg)'],
    ['.card', () => puzzlePair(TOPIC.color, TOPIC.soft), 'right:70px; top:1230px; width:200px; transform:rotate(6deg)'],
  ],
};
