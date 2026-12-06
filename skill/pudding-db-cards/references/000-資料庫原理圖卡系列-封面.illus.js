// 000 系列封面：系列主色用毛線球的赤陶紅（不屬於任何單一主題，所以用布丁玩具的顏色）
const TOPIC = { color: '#C95C44', soft: '#F3D2C6' };
const PLACEMENT = {
  '16x9': [
    ['.card', () => pudding('wave', '', 'c1'), 'right:300px; top:250px; width:380px; transform:rotate(3deg)'],
    ['.card', () => yarnBall(), 'right:170px; top:640px; width:150px; transform:rotate(-12deg)'],
    ['.card', () => yarnTables('#C48A10', '#F4DFA6'), 'right:150px; top:120px; width:280px; transform:rotate(6deg)'],
    ['.card', () => miniKey(), 'right:700px; top:180px; width:100px; transform:rotate(-24deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:640px; top:560px; width:90px'],
    ['.card', () => sparkles('#C48A10'), 'right:90px; top:420px; width:70px'],
    ['.card', () => heart(), 'right:110px; top:330px; width:40px; transform:rotate(14deg)'],
    ['.card', () => paws(), 'left:110px; bottom:90px; width:200px'],
  ],
};
