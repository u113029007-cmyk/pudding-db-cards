// 005 ERD 要怎麼畫 主題封面：主色同主題（鉛筆綠）
const TOPIC = { color: '#5E8C4A', soft: '#D6E4CC' };
const PLACEMENT = {
  '16x9': [
    ['.card', () => puddingOpts('hold', { prop: pencilProp(100, 172, TOPIC.color, TOPIC.soft, 1), paws: [[76,184],[122,164]], uid: 'c1' }), 'right:520px; top:250px; width:380px; transform:rotate(3deg)'],
    ['.card', () => erdSketch(TOPIC.color, TOPIC.soft), 'right:130px; top:170px; width:340px; transform:rotate(5deg)'],
    ['.card', () => yarnBall(), 'right:450px; top:700px; width:120px; transform:rotate(-12deg)'],
    ['.card', () => drawingScene(TOPIC.color, TOPIC.soft, 'c2'), 'right:110px; top:540px; width:300px'],
    ['.card', () => sparkles('#C95C44'), 'right:110px; top:480px; width:70px'],
    ['.card', () => sparkles(TOPIC.color), 'right:900px; top:200px; width:80px'],
    ['.card', () => heart(), 'right:470px; top:300px; width:44px; transform:rotate(14deg)'],
    ['.card', () => paws(), 'left:110px; bottom:90px; width:200px'],
  ],
};
