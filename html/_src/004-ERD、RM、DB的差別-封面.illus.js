// 004 ERD、RM、DB 的差別 主題封面：主色同主題（灰藍）
const TOPIC = { color: '#4F7CA8', soft: '#D3E0EC' };
const PLACEMENT = {
  '16x9': [
    ['.card', () => pudding('wave', '', 'c1'), 'right:520px; top:250px; width:380px; transform:rotate(3deg)'],
    ['.card', () => erdBlocks(TOPIC.color, TOPIC.soft), 'right:150px; top:170px; width:320px; transform:rotate(5deg)'],
    ['.card', () => dbCylinder(TOPIC.color, TOPIC.soft), 'right:200px; top:560px; width:150px; transform:rotate(-6deg)'],
    ['.card', () => yarnBall(), 'right:400px; top:680px; width:130px; transform:rotate(-12deg)'],
    ['.card', () => pencil(), 'right:930px; top:150px; width:200px; transform:rotate(-18deg)'],
    ['.card', () => pudding('point', '', 'c2'), 'left:650px; top:740px; width:160px; transform:rotate(-4deg)'],
    ['.card', () => sparkles('#C95C44'), 'left:830px; top:760px; width:70px'],
    ['.card', () => sparkles(TOPIC.color), 'right:110px; top:470px; width:80px'],
    ['.card', () => heart(), 'right:470px; top:300px; width:44px; transform:rotate(14deg)'],
    ['.card', () => paws(), 'left:110px; bottom:90px; width:200px'],
  ],
};
