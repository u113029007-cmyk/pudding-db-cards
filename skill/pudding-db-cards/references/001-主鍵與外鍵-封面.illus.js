// 001 主鍵與外鍵 主題封面：主色同主題（芥末黃）
const TOPIC = { color: '#C48A10', soft: '#F4DFA6' };
const PLACEMENT = {
  '16x9': [
    ['.card', () => pudding('wave', '', 'c1'), 'right:600px; top:250px; width:380px; transform:rotate(3deg)'],
    ['.card', () => yarnBall(), 'right:430px; top:660px; width:140px; transform:rotate(-12deg)'],
    ['.card', () => yarnTables('#C48A10', '#F4DFA6'), 'right:230px; top:170px; width:300px; transform:rotate(6deg)'],
    ['.card', () => miniKey(), 'right:1000px; top:170px; width:100px; transform:rotate(-24deg)'],
    ['.card', () => sparkles('#C95C44'), 'right:940px; top:720px; width:80px'],
    ['.card', () => sparkles('#C48A10'), 'right:300px; top:520px; width:80px'],
    ['.card', () => heart(), 'right:520px; top:300px; width:44px; transform:rotate(14deg)'],
    ['.card', () => paws(), 'left:110px; bottom:90px; width:200px'],
  ],
};
