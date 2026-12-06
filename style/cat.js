// 主角：兩腳站立的三花貓，雙眼周圍是黑色毛塊
// catSVG(pose, opts) 回傳 <g> 字串，座標系 0..200 x 0..260
const CAT = {
  white: '#FFFFFF', orange: '#E38B3F', orangeLight: '#F0A866',
  black: '#3B2B24', blackLight: '#57423A', pink: '#EFA3A0',
  blush: '#F2B8AE', eye: '#FFFFFF', pupil: '#16141A', navy: '#1F2A44'
};

function catSVG(pose = 'stand', opts = {}) {
  const c = CAT, id = pose + (opts.uid || '');
  const prop = opts.prop || '';
  // 白色部位（身體、腳、手臂）用 goo 濾鏡融合成一個圓滑輪廓
  let arms = `<ellipse cx="54" cy="166" rx="14" ry="25" transform="rotate(20 54 166)"/>
              <ellipse cx="146" cy="166" rx="14" ry="25" transform="rotate(-20 146 166)"/>`;
  let front = '';
  if (pose === 'wave') arms = `<ellipse cx="54" cy="166" rx="14" ry="25" transform="rotate(20 54 166)"/>
      <ellipse cx="152" cy="130" rx="13" ry="28" transform="rotate(32 152 130)"/><circle cx="163" cy="106" r="13"/>`;
  if (pose === 'point') arms = `<ellipse cx="54" cy="166" rx="14" ry="25" transform="rotate(20 54 166)"/>
      <ellipse cx="160" cy="150" rx="13" ry="28" transform="rotate(-62 160 150)"/><circle cx="182" cy="139" r="11"/>`;
  if (pose === 'hold') {
    arms = `<ellipse cx="66" cy="160" rx="13" ry="24" transform="rotate(-35 66 160)"/>
            <ellipse cx="134" cy="160" rx="13" ry="24" transform="rotate(35 134 160)"/>`;
    // 道具放在身體前，兩隻手掌壓在道具上
    const pw = opts.paws || [[76,162],[104,160]];
    front = `${prop}` + pw.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${c.white}"/>`).join('');
  }
  const tail = `M138 206 C 186 206, 192 160, 173 139 C 166 131, 156 137, 162 146 C 175 166, 168 190, 136 193 Z`;
  return `
  <g class="cat">
    <defs>
      <filter id="goo-${id}"><feGaussianBlur stdDeviation="5"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"/></filter>
      <clipPath id="tail-${id}"><path d="${tail}"/></clipPath>
      <clipPath id="body-${id}"><ellipse cx="100" cy="178" rx="50" ry="50"/></clipPath>
      <clipPath id="head-${id}"><ellipse cx="100" cy="88" rx="62" ry="50"/></clipPath>
    </defs>
    <!-- 尾巴：橘底黑條紋 -->
    <path d="${tail}" fill="${c.orange}"/>
    <g clip-path="url(#tail-${id})" fill="${c.black}">
      <rect x="150" y="150" width="40" height="9" transform="rotate(-20 170 155)"/>
      <rect x="150" y="172" width="40" height="9" transform="rotate(-5 170 176)"/>
      <rect x="140" y="188" width="40" height="9" transform="rotate(20 160 192)"/>
    </g>
    <!-- 白色身體＋四肢（融合） -->
    <g filter="url(#goo-${id})" fill="${c.white}">
      <ellipse cx="100" cy="178" rx="50" ry="50"/>
      <rect x="72" y="200" width="24" height="44" rx="12"/>
      <rect x="104" y="200" width="24" height="44" rx="12"/>
      <ellipse cx="84" cy="244" rx="15" ry="8"/>
      <ellipse cx="116" cy="244" rx="15" ry="8"/>
      ${arms}
    </g>
    <!-- 身上斑塊 -->
    <g clip-path="url(#body-${id})">
      <ellipse cx="62" cy="168" rx="34" ry="40" fill="${c.orange}"/>
      <path d="M46 150 C 54 165, 54 182, 48 198" stroke="${c.orangeLight}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="142" cy="202" rx="22" ry="20" fill="${c.black}"/>
    </g>
    <!-- 耳朵：全黑 -->
    <path d="M44 74 L 50 20 Q 54 13, 61 20 L 94 52 Z" fill="${c.black}"/>
    <path d="M55 58 L 58 31 L 78 50 Z" fill="${c.pink}" opacity=".75"/>
    <path d="M156 74 L 150 20 Q 146 13, 139 20 L 106 52 Z" fill="${c.black}"/>
    <path d="M145 58 L 142 31 L 122 50 Z" fill="${c.pink}" opacity=".75"/>
    <!-- 頭 -->
    <ellipse cx="100" cy="88" rx="62" ry="50" fill="${c.white}"/>
    <!-- 上半臉黑色（額頭連到雙眼） -->
    <g clip-path="url(#head-${id})">
      <path d="M34 98 C 44 108, 66 110, 86 101 C 92 98, 94 90, 95 80 L 98 52 L 102 52 L 105 80 C 106 90, 108 98, 114 101 C 134 110, 156 108, 166 98 L 166 30 L 34 30 Z" fill="${c.black}"/>
    </g>
    <!-- 眼睛 -->
    <ellipse cx="75" cy="90" rx="8" ry="9" fill="${c.eye}"/>
    <ellipse cx="76" cy="91" rx="5.2" ry="6.2" fill="${c.pupil}"/>
    <circle cx="78" cy="88" r="2" fill="#fff"/>
    <ellipse cx="125" cy="90" rx="8" ry="9" fill="${c.eye}"/>
    <ellipse cx="124" cy="91" rx="5.2" ry="6.2" fill="${c.pupil}"/>
    <circle cx="126" cy="88" r="2" fill="#fff"/>
    <!-- 腮紅、鼻子、嘴 -->
    <ellipse cx="64" cy="117" rx="9" ry="5" fill="${c.blush}" opacity=".9"/>
    <ellipse cx="136" cy="117" rx="9" ry="5" fill="${c.blush}" opacity=".9"/>
    <path d="M95 106 Q 100 103, 105 106 Q 100 113, 95 106 Z" fill="${c.pink}"/>
    <path d="M100 111 Q 100 117, 94 118 M100 111 Q 100 117, 106 118" stroke="${c.navy}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${pose === 'hold' ? front : prop}
  </g>`;
}

// 道具：鑰匙（主鍵的比喻）
function keyProp(x, y, color = '#E5B93C', s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <circle cx="0" cy="0" r="16" fill="${color}"/>
    <circle cx="0" cy="0" r="6" fill="#EFE4CF"/>
    <rect x="12" y="-4" width="40" height="8" rx="3" fill="${color}"/>
    <rect x="40" y="2" width="6" height="10" rx="2" fill="${color}"/>
    <rect x="30" y="2" width="5" height="8" rx="2" fill="${color}"/>
  </g>`;
}

// 紙紋與顆粒濾鏡（放在每個 svg 的 defs 裡）
const GRAIN_DEFS = `
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7" result="n"/>
    <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.18  0 0 0 0 0.10  0 0 0 2.2 -1.25" result="specks"/>
    <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -1 -1 -1 0 2.9" result="c0"/>
    <feComposite in="c0" in2="SourceAlpha" operator="in" result="colored"/>
    <feComposite in="specks" in2="colored" operator="in" result="s2"/>
    <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="s2"/></feMerge>
  </filter>`;
