// 003 MySQL 與 MariaDB：第 ③ 階段插圖擺放
// 主題主色：藍綠（分支的意象，使用者同意）
const TOPIC = { color: '#3E7C8C', soft: '#CFE3E6' };
document.documentElement.style.setProperty('--topic-ink', '#2C5F6C');

// 布丁拿分岔的樹枝（fork）
const P_BRANCH = () => puddingOpts('hold', { prop: branchProp(122, 196, TOPIC.color, TOPIC.soft, .78), paws: [[114,198],[130,198]], uid: 'br', bg: TOPIC.soft });

const PLACEMENT = {
  a4: [
    ['.card', () => pudding('wave', '', 'h'), 'right:72px; top:36px; width:118px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:30px; width:46px'],
    ['.card', () => yarnBall(), 'right:196px; top:110px; width:50px; transform:rotate(-10deg)'],
    ['.point:nth-of-type(1)', () => pudding('point', '', 'p1', TOPIC.soft), 'right:206px; bottom:8px; width:80px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => langToBox(TOPIC.color, TOPIC.soft), 'right:34px; bottom:14px; width:150px; transform:rotate(2deg)'],
    ['.point:nth-of-type(2)', P_BRANCH, 'right:40px; bottom:4px; width:92px; transform:rotate(3deg)'],
    ['.point:nth-of-type(2)', () => nameTags(TOPIC.color, TOPIC.soft), 'right:150px; bottom:12px; width:128px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => puzzlePair(TOPIC.color, TOPIC.soft), 'right:70px; bottom:14px; width:92px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(3)', () => heart(), 'right:180px; bottom:30px; width:18px; transform:rotate(10deg)'],
    ['.sources', () => paws(), 'right:6px; top:-28px; width:90px'],
  ],
  '16x9': [
    ['.card', () => pudding('wave', '', 'h'), 'right:150px; top:40px; width:150px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:96px; top:40px; width:70px'],
    ['.card', () => yarnBall(), 'right:320px; top:150px; width:80px; transform:rotate(-10deg)'],
    ['.card', () => langToBox(TOPIC.color, TOPIC.soft), 'right:460px; top:80px; width:200px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => pudding('point', '', 'p1', TOPIC.soft), 'right:18px; bottom:16px; width:110px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(2)', P_BRANCH, 'right:200px; top:-112px; width:136px; transform:rotate(4deg)'],
    ['.point:nth-of-type(2)', () => nameTags(TOPIC.color, TOPIC.soft), 'right:18px; bottom:14px; width:104px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => pudding('point', '', 'p3', TOPIC.soft), 'right:30px; top:-100px; width:124px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(3)', () => puzzlePair(TOPIC.color, TOPIC.soft), 'left:30px; bottom:16px; width:110px; transform:rotate(-4deg)'],
    ['.point:nth-of-type(3)', () => heart(), 'left:160px; bottom:40px; width:24px; transform:rotate(10deg)'],
    ['.sources', () => paws(), 'right:10px; top:-40px; width:110px'],
  ],
  '9x16': [
    ['.card', () => pudding('wave', '', 'h'), 'right:80px; top:56px; width:170px; transform:rotate(4deg)'],
    ['.card', () => sparkles(TOPIC.color), 'right:40px; top:50px; width:70px'],
    ['.card', () => yarnBall(), 'right:250px; top:236px; width:60px; transform:rotate(-10deg)'],
    ['.point:nth-of-type(1)', () => pudding('point', '', 'p1', TOPIC.soft), 'right:30px; bottom:4px; width:126px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(1)', () => langToBox(TOPIC.color, TOPIC.soft), 'left:30px; bottom:24px; width:150px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(2)', P_BRANCH, 'right:40px; bottom:70px; width:120px; transform:rotate(3deg)'],
    ['.point:nth-of-type(2)', () => nameTags(TOPIC.color, TOPIC.soft), 'left:40px; bottom:92px; width:140px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => pudding('stand', '', 'p3', TOPIC.soft), 'right:36px; bottom:8px; width:112px; transform:rotate(-3deg)'],
    ['.point:nth-of-type(3)', () => puzzlePair(TOPIC.color, TOPIC.soft), 'left:34px; bottom:24px; width:110px; transform:rotate(2deg)'],
    ['.sources', () => paws(), 'right:10px; top:-36px; width:110px'],
  ],
};
