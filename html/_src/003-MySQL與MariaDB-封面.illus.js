// 003 系列封面：版面同 000，系列主色維持赤陶紅；道具換成 003 的分岔樹枝、對話框與盒子
const TOPIC = { color: '#C95C44', soft: '#F3D2C6' };
const PLACEMENT = {
  '16x9': [
    ['.card', () => pudding('wave', '', 'c3'), 'right:600px; top:250px; width:380px; transform:rotate(3deg)'],
    ['.card', () => yarnBall(), 'right:430px; top:660px; width:140px; transform:rotate(-12deg)'],
    ['.card', () => langToBox('#3E7C8C', '#CFE3E6'), 'right:200px; top:210px; width:320px; transform:rotate(5deg)'],
    ['.card', () => nameTags('#3E7C8C', '#CFE3E6'), 'right:960px; top:170px; width:200px; transform:rotate(-8deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:960px; top:600px; width:90px'],
    ['.card', () => sparkles('#3E7C8C'), 'right:300px; top:520px; width:80px'],
    ['.card', () => heart(), 'right:520px; top:300px; width:44px; transform:rotate(14deg)'],
    ['.card', () => puddingOpts('hold', { prop: branchProp(122, 196, '#3E7C8C', '#CFE3E6', .78), paws: [[114,198],[130,198]], uid: 'c3b' }), 'right:150px; top:560px; width:200px; transform:rotate(-4deg)'],
    ['.card', () => puzzlePair('#3E7C8C', '#CFE3E6'), 'right:400px; top:850px; width:130px; transform:rotate(-8deg)'],
    ['.card', () => paws(), 'left:110px; bottom:90px; width:200px'],
  ],
};
