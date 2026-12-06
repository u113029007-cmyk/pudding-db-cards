// 005 ERD 要怎麼畫：第 ③ 階段插圖擺放
// 主題主色：鉛筆綠（畫圖的意象，使用者同意）
const TOPIC = { color: '#5E8C4A', soft: '#D6E4CC' };
document.documentElement.style.setProperty('--topic-ink', '#46693A');

// 布丁拿鉛筆
const P_PENCIL = (uid) => puddingOpts('hold', { prop: pencilProp(100, 172, TOPIC.color, TOPIC.soft, 1), paws: [[76,184],[122,164]], uid, bg: TOPIC.soft });

// 側面舉手指向右邊（要放在被指的東西左邊）
const P_SIDEPT = (uid) => puddingOpts('side', { point: true, uid, bg: TOPIC.soft });

const PLACEMENT = {
  a4: [
    ['.card', () => pudding('wave', '', 'h'), 'right:20px; top:30px; width:100px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:126px; top:34px; width:44px'],
    ['.card', () => yarnBall(), 'right:140px; top:92px; width:34px; transform:rotate(-10deg)'],
    ['.point:nth-of-type(1)', () => P_PENCIL('p1'), 'right:8px; bottom:0px; width:66px; transform:rotate(3deg)'],
    ['.point:nth-of-type(1)', () => sparkles('#C95C44'), 'right:150px; bottom:24px; width:30px'],
    ['.point:nth-of-type(2)', () => erdSketch(TOPIC.color, TOPIC.soft), 'right:110px; bottom:8px; width:100px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(2)', () => P_SIDEPT('p2'), 'right:226px; bottom:0px; width:66px'],
    ['.point:nth-of-type(3)', () => drawingScene(TOPIC.color, TOPIC.soft, 'p3'), 'right:24px; bottom:2px; width:120px'],
    ['.point:nth-of-type(3)', () => heart(), 'right:170px; bottom:24px; width:18px; transform:rotate(10deg)'],
    ['.sources', () => paws(), 'right:6px; top:-28px; width:90px'],
  ],
  '16x9': [
    ['.card', () => pudding('wave', '', 'h'), 'right:150px; top:40px; width:150px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:96px; top:40px; width:70px'],
    ['.card', () => yarnBall(), 'right:320px; top:150px; width:80px; transform:rotate(-10deg)'],
    ['.card', () => erdSketch(TOPIC.color, TOPIC.soft), 'right:430px; top:90px; width:150px; transform:rotate(-6deg)'],
    ['.card', () => puddingOpts('side', { point: true, uid: 'hs' }), 'right:600px; top:62px; width:130px'],
    ['.point:nth-of-type(1)', () => P_PENCIL('p1'), 'right:18px; bottom:10px; width:120px; transform:rotate(3deg)'],
        ['.point:nth-of-type(2)', () => sparkles('#C95C44'), 'right:24px; bottom:60px; width:40px'],
    ['.point:nth-of-type(3)', () => drawingScene(TOPIC.color, TOPIC.soft, 'p3'), 'right:8px; top:-90px; width:190px'],
    ['.point:nth-of-type(3)', () => heart(), 'right:60px; bottom:40px; width:30px; transform:rotate(10deg)'],
    ['.sources', () => paws(), 'right:10px; top:-40px; width:110px'],
  ],
  '9x16': [
    ['.card', () => pudding('wave', '', 'h'), 'right:56px; top:56px; width:150px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:50px; width:70px'],
    ['.card', () => yarnBall(), 'right:200px; top:60px; width:54px; transform:rotate(-10deg)'],
    ['.point:nth-of-type(1)', () => P_PENCIL('p1'), 'right:30px; bottom:4px; width:130px; transform:rotate(3deg)'],
    ['.point:nth-of-type(1)', () => sparkles('#C95C44'), 'left:60px; bottom:60px; width:50px'],
    ['.point:nth-of-type(2)', () => P_SIDEPT('p2'), 'left:40px; bottom:20px; width:120px'],
    ['.point:nth-of-type(2)', () => erdSketch(TOPIC.color, TOPIC.soft), 'right:24px; bottom:40px; width:130px; transform:rotate(4deg)'],
    ['.point:nth-of-type(3)', () => drawingScene(TOPIC.color, TOPIC.soft, 'p3'), 'right:20px; bottom:4px; width:134px'],
    ['.point:nth-of-type(3)', () => heart(), 'left:70px; bottom:50px; width:30px; transform:rotate(10deg)'],
    ['.sources', () => paws(), 'right:10px; top:-36px; width:110px'],
  ],
};
