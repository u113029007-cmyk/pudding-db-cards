// 002 系列封面：版面同 000，系列主色維持赤陶紅；道具換成正規化的收納盒與剪刀
const TOPIC = { color: '#C95C44', soft: '#F3D2C6' };
const PLACEMENT = {
  '16x9': [
    ['.card', () => pudding('wave', '', 'c2'), 'right:600px; top:250px; width:380px; transform:rotate(3deg)'],
    ['.card', () => yarnBall(), 'right:430px; top:660px; width:140px; transform:rotate(-12deg)'],
    ['.card', () => sortBox('#8A5A7A', '#EBD5E2'), 'right:200px; top:200px; width:320px; transform:rotate(6deg)'],
    ['.card', () => cutLine('#8A5A7A'), 'right:960px; top:190px; width:170px; transform:rotate(-12deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:960px; top:600px; width:90px'],
    ['.card', () => sparkles('#8A5A7A'), 'right:300px; top:520px; width:80px'],
    ['.card', () => heart(), 'right:520px; top:300px; width:44px; transform:rotate(14deg)'],
    ['.card', () => puddingOpts('hold', { prop: `<g transform="rotate(-22 114 170)">${scissorsProp(116, 170, '#8A5A7A', .9)}</g>`, paws: [[90,160],[96,190]], uid: 'c2s' }), 'right:150px; top:560px; width:200px; transform:rotate(-4deg)'],
    ['.card', () => fishSnack(), 'right:400px; top:840px; width:100px; transform:rotate(-10deg)'],
    ['.card', () => paws(), 'left:110px; bottom:90px; width:200px'],
  ],
};
