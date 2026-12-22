/* 열림 캐릭터 v2 — 2등신 파스텔 꼬마. 마을색 = 옷 계열, 유형마다 헤어·모자·옷·도구·자세가 달라요.
   자세 규칙: E는 몸을 여는 자세(손 흔들기·들어 올리기·가리키기), I는 모으는 자세(두 손으로 안기·턱 괴기·허리 짚기). */
const mix = (h, k) => {
  const n = parseInt(h.slice(1), 16), t = k < 0 ? 0 : 255, p = Math.abs(k);
  const f = v => Math.round(v + (t - v) * p);
  return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1);
};
const SKIN = ['#FCDCC4', '#F5C9A6', '#E9B38C', '#FFE4D0', '#D9A07A'];
const HAIR = { navy: '#3B3F66', brown: '#7A5240', dark: '#3A2C2A', ginger: '#C97A4A', plum: '#6E4A6E', choco: '#5A3B30', honey: '#C99A55', ash: '#6A6478' };
/* hair, hc, hat, fit(옷), tool, pose, skin, a(포인트색), look(소개용) */
const SPEC = {
  INTJ: ['side', 'navy', '', 'coat', 'blueprint', 'hold', 0, '#6E5BB8', '단정한 옆가르마, 롱코트, 설계도 두루마리'],
  INTP: ['messy', 'brown', 'phones', 'hoodie', 'loupe', 'think', 3, '#6E5BB8', '부스스한 머리, 헤드폰, 후드티, 돋보기'],
  ENTJ: ['short', 'dark', '', 'blazer', 'tablet', 'point', 1, '#E07A7A', '짧은 머리, 블레이저와 넥타이, 차트 태블릿'],
  ENTP: ['spiky', 'ginger', 'cap', 'varsity', 'bulb', 'raise', 0, '#F2A65A', '삐죽 머리, 거꾸로 쓴 캡, 야구점퍼, 전구'],
  INFJ: ['long', 'plum', '', 'cardigan', 'lantern', 'hold', 3, '#E8A0B4', '긴 머리, 카디건, 작은 등불'],
  INFP: ['curly', 'choco', 'flowers', 'sweater', 'notebook', 'hold', 1, '#F2A0B8', '곱슬머리, 꽃 화관, 니트, 깃펜 노트'],
  ENFJ: ['pony', 'brown', '', 'vest', 'flag', 'raise', 2, '#F08A7A', '포니테일, 조끼와 나비넥타이, 안내 깃발'],
  ENFP: ['bun', 'honey', 'star', 'overalls', 'balloon', 'wave', 0, '#F59AB0', '똥머리와 별 핀, 멜빵바지, 풍선'],
  ISTJ: ['part', 'dark', 'glasses', 'shirt', 'files', 'hold', 1, '#4A7F8F', '반듯한 가르마, 안경, 셔츠와 넥타이, 서류철'],
  ISFJ: ['bob', 'choco', '', 'apron', 'teapot', 'hold', 3, '#F2B8A0', '단발, 앞치마, 따뜻한 찻주전자'],
  ESTJ: ['short', 'navy', 'conductor', 'uniform', 'clipboard', 'point', 2, '#F2C14E', '제복과 배지, 반장 모자, 체크리스트'],
  ESFJ: ['pony', 'honey', 'ribbon', 'host', 'cake', 'raise', 0, '#F28AA0', '리본 포니테일, 원피스, 케이크 쟁반'],
  ISTP: ['messy', 'dark', 'beanie', 'mechanic', 'wrench', 'hip', 4, '#E07A4A', '비니, 작업복, 렌치'],
  ISFP: ['long', 'ginger', 'beret', 'smock', 'palette', 'hold', 0, '#E07A9A', '베레모, 물감 묻은 작업복, 팔레트'],
  ESTP: ['spiky', 'dark', 'band', 'jersey', 'ball', 'raise', 2, '#E0604A', '헤어밴드, 운동복, 농구공'],
  ESFP: ['curly', 'plum', 'star', 'sparkle', 'mic', 'wave', 3, '#E86AA8', '곱슬머리, 반짝이 재킷, 마이크']
};
const POSE = { // 왼손, 오른손, 도구 기준점, 팔꿈치(허리 짚기만)
  hold: [[53, 91], [67, 91], [60, 88]],
  think: [[40, 97], [66, 61], [40, 97]],
  point: [[40, 97], [99, 62], [40, 97]],
  wave: [[38, 97], [90, 40], [38, 97]],
  raise: [[40, 97], [92, 42], [92, 42]],
  hip: [[40, 90], [80, 90], [80, 90], [[30, 80], [90, 80]]]
};
const TOOL = {
  blueprint: a => `<g transform="rotate(-18)"><rect x="-17" y="-5" width="34" height="10" rx="5" fill="#E3E8FF"/><ellipse cx="-17" cy="0" rx="3" ry="5" fill="#B7C2F0"/><path d="M-10 -1h20M-6 2h12" stroke="#7D8FD8" stroke-width="1.4"/></g>`,
  loupe: a => `<path d="M3 3l8 8" stroke="#5A5470" stroke-width="4" stroke-linecap="round"/><circle cx="-3" cy="-3" r="8" fill="#E6F4FF" fill-opacity=".8" stroke="#5A5470" stroke-width="3"/><path d="M-7 -6a5 5 0 0 1 4-3" stroke="#fff" stroke-width="2" fill="none"/>`,
  tablet: a => `<rect x="-11" y="-14" width="22" height="26" rx="3" fill="#3B3F5C"/><rect x="-8" y="-11" width="16" height="19" rx="1.5" fill="#F4F1FF"/><path d="M-5 5v-4M-1 5v-8M3 5v-6M7 5v-11" stroke="${a}" stroke-width="2.4"/>`,
  bulb: a => `<g class="tl"><circle cx="0" cy="-13" r="9" fill="#FFE89A" stroke="#E8B84A" stroke-width="1.5"/><rect x="-4" y="-5" width="8" height="6" rx="1.5" fill="#A9A6BE"/><path d="M-14 -22l-4-3M14 -22l4-3M0 -26v-5" stroke="#FFD27A" stroke-width="2" stroke-linecap="round"/></g>`,
  lantern: a => `<circle cx="0" cy="8" r="13" fill="#FFD27A" opacity=".3"/><path d="M-5 -1h10" stroke="#6B4A36" stroke-width="2"/><rect x="-6" y="0" width="12" height="15" rx="3" fill="#FFD27A" stroke="#E8A93A" stroke-width="1.5"/><path d="M-2 4v7M2 4v7" stroke="#E8A93A"/>`,
  notebook: a => `<rect x="-10" y="-12" width="20" height="24" rx="2.5" fill="#FFF6E0" stroke="#D8B98A" stroke-width="1.5"/><path d="M-6 -5h12M-6 0h12M-6 5h8" stroke="#D8B98A" stroke-width="1.3"/><path d="M8 -4C14 -14 20 -18 22 -20C20 -12 14 -6 8 -4Z" fill="${a}"/>`,
  flag: a => `<path d="M0 10V-34" stroke="#6B4A36" stroke-width="2.6" stroke-linecap="round"/><path class="tl" d="M0 -34L24 -27L0 -19Z" fill="${a}"/>`,
  balloon: a => `<path d="M0 0C-5 -12 5 -20 0 -32" stroke="#8A8598" stroke-width="1.2" fill="none"/><g class="tl"><ellipse cx="0" cy="-44" rx="11" ry="13" fill="${a}"/><path d="M-2 -31h4l-2 3z" fill="${a}"/><ellipse cx="-4" cy="-49" rx="3" ry="4" fill="#fff" opacity=".5"/></g>`,
  files: a => `<rect x="-12" y="-10" width="24" height="18" rx="2" fill="#F2D49A"/><rect x="-10" y="-14" width="22" height="18" rx="2" fill="#FFF8E6" stroke="#D8C08A"/><rect x="-12" y="-6" width="24" height="16" rx="2" fill="${a}"/>`,
  teapot: a => `<path d="M10 -2C16 -4 18 -10 20 -12" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="0" rx="12" ry="9" fill="#FFFDF7" stroke="#E0D4C4" stroke-width="1.5"/><ellipse cx="0" cy="-9" rx="5" ry="2.5" fill="${a}"/><path d="M-6 1h12" stroke="${a}" stroke-width="3"/>`,
  clipboard: a => `<rect x="-10" y="-13" width="20" height="26" rx="2.5" fill="#C9A27A"/><rect x="-7" y="-9" width="14" height="19" fill="#fff"/><rect x="-4" y="-15" width="8" height="5" rx="1.5" fill="#8A8598"/><path d="M-5 -4l2 2 4-4M-5 4l2 2 4-4" stroke="${a}" stroke-width="1.8" fill="none"/>`,
  cake: a => `<g class="tl"><ellipse cx="0" cy="-3" rx="16" ry="3.5" fill="#E8E4F2"/><rect x="-10" y="-17" width="20" height="13" rx="3" fill="#FFF1D6"/><path d="M-10 -14C-6 -10 -3 -15 0 -12C3 -15 6 -10 10 -14V-17H-10Z" fill="${a}"/><circle cx="0" cy="-20" r="3" fill="#E0504A"/></g>`,
  wrench: a => `<g transform="rotate(35)"><rect x="-2.5" y="-4" width="5" height="20" rx="2.5" fill="#A9B2C3"/><path d="M-7 -12a7 7 0 1 0 14 0l-4 0v4h-6v-4z" fill="#A9B2C3"/></g>`,
  palette: a => `<ellipse cx="0" cy="0" rx="14" ry="10" fill="#F3E3C3"/><circle cx="-6" cy="-3" r="2.6" fill="#F28AA0"/><circle cx="0" cy="-5" r="2.6" fill="#86C9C4"/><circle cx="6" cy="-2" r="2.6" fill="#F0C75E"/><circle cx="4" cy="4" r="2.6" fill="#AE98EA"/><path d="M-4 6L-14 18" stroke="#8C5E3F" stroke-width="2.4" stroke-linecap="round"/>`,
  ball: a => `<g class="tl"><circle cx="0" cy="-12" r="10" fill="#F08C3A"/><path d="M-10 -12h20M0 -22v20M-7 -19c4 4 4 10 0 14M7 -19c-4 4-4 10 0 14" stroke="#9A4A1A" stroke-width="1.3" fill="none"/></g>`,
  mic: a => `<rect x="-2.5" y="-2" width="5" height="13" rx="2" fill="#4A4660"/><circle cx="0" cy="-6" r="6" fill="#C9C6D8"/><path d="M-4 -8h8M-4 -5h8" stroke="#8A8598"/>`
};
let _uid = 0;
function charSVG(t, cls = '') {
  const d = TYPES[t], [hair, hcK, hat, fit, tool, pose, sk, a] = SPEC[t];
  const k = d.c, dk = mix(k, -.28), lt = mix(k, .5), skin = SKIN[sk], hc = HAIR[hcK], hcl = mix(hc, .25), id = 'k' + (++_uid);
  const P = POSE[pose], [L, R, A] = P, E = P[3];
  const W = '#FFFDF8', ink = '#2B2840';
  let arm = fit === 'vest' || fit === 'shirt' ? '#F4F1FF' : fit === 'varsity' ? lt : fit === 'smock' ? lt : k;
  // 머리 뒤
  const back = {
    long: `<path d="M34 42C32 16 88 16 86 42L88 80C86 86 78 86 76 80L74 54H46L44 80C42 86 34 86 32 80Z" fill="${hc}"/>`,
    bob: `<path d="M33 44C31 16 89 16 87 44L88 64C80 70 40 70 32 64Z" fill="${hc}"/>`,
    pony: `<path d="M80 30C96 34 98 56 92 72C90 62 86 50 78 42Z" fill="${hc}"/>`,
    bun: `<circle cx="60" cy="14" r="10" fill="${hc}"/><circle cx="57" cy="11" r="3" fill="${hcl}"/>`,
    curly: [[36, 52], [84, 52], [34, 40], [86, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${hc}"/>`).join('')
  }[hair] || '';
  // 앞머리
  const front = {
    side: `<path d="M36 42C35 20 50 15 62 16C77 17 86 28 84 44C80 31 72 25 62 27C55 32 46 34 36 42Z" fill="${hc}"/>`,
    part: `<path d="M36 44C35 20 50 15 60 16C74 16 86 26 84 44C82 34 76 28 66 28L60 22L56 28C48 30 40 36 36 44Z" fill="${hc}"/>`,
    short: `<path d="M36 40C36 22 48 16 60 16C74 16 84 24 84 40C78 31 70 28 60 30C50 28 42 33 36 40Z" fill="${hc}"/>`,
    messy: `<path d="M35 42C32 27 40 17 50 16L52 9 58 15 64 8 67 16 75 12 74 19C83 22 87 31 85 42C80 32 68 27 59 31C50 27 40 33 35 42Z" fill="${hc}"/>`,
    spiky: `<path d="M35 40L30 30 40 28 38 16 50 21 54 8 62 19 72 9 72 22 86 18 80 30 88 36C80 30 68 27 60 30C50 27 42 32 35 40Z" fill="${hc}"/>`,
    long: `<path d="M36 44C35 20 50 16 60 16C72 16 86 22 84 44C78 32 70 26 62 26C56 34 46 38 36 44Z" fill="${hc}"/>`,
    bob: `<path d="M36 40C36 22 48 17 60 17C72 17 84 22 84 40C76 33 44 33 36 40Z" fill="${hc}"/>`,
    pony: `<path d="M36 41C36 22 48 16 60 16C74 16 84 24 84 40C76 30 66 27 58 31C50 29 42 34 36 41Z" fill="${hc}"/>`,
    bun: `<path d="M36 41C36 22 48 17 60 17C72 17 84 23 84 41C78 32 68 29 60 29C52 29 42 33 36 41Z" fill="${hc}"/>`,
    curly: [[38, 34], [45, 23], [56, 18], [68, 19], [78, 26], [83, 37]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${hc}"/>`).join('')
  }[hair];
  const hats = {
    phones: `<path d="M35 44C35 14 85 14 85 44" stroke="#5A5470" stroke-width="4.5" fill="none"/><rect x="29" y="37" width="10" height="16" rx="4" fill="${a}"/><rect x="81" y="37" width="10" height="16" rx="4" fill="${a}"/>`,
    cap: `<path d="M37 36C38 16 82 16 83 36Z" fill="${a}"/><path d="M38 34C30 32 24 34 22 37C28 39 34 38 40 37Z" fill="${mix(a, -.2)}"/><circle cx="60" cy="18" r="2.5" fill="${mix(a, -.2)}"/>`,
    flowers: [[40, 27, '#F7B8C8'], [49, 20, '#FFF1B0'], [60, 17, '#F2A0B8'], [71, 20, '#FFFDF7'], [80, 27, '#F7B8C8']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="4.6" fill="${c}"/><circle cx="${x}" cy="${y}" r="1.6" fill="#F0C75E"/>`).join(''),
    star: `<path d="M79 17l2.2 4.4 4.8.7-3.5 3.4.8 4.8-4.3-2.3-4.3 2.3.8-4.8-3.5-3.4 4.8-.7z" fill="#FFD27A" stroke="#E8A93A"/>`,
    glasses: '',
    conductor: `<path d="M36 34C37 14 83 14 84 34Z" fill="${dk}"/><rect x="36" y="28" width="48" height="6" rx="2" fill="${a}"/><path d="M42 34C50 40 70 40 78 34Z" fill="${ink}"/><circle cx="60" cy="23" r="3" fill="${a}"/>`,
    ribbon: `<path d="M86 22l-9-6v12zM86 22l9-6v12z" fill="${a}"/><circle cx="86" cy="22" r="3" fill="${mix(a, -.2)}"/>`,
    beanie: `<path d="M35 37C35 11 85 11 85 37Z" fill="${a}"/><rect x="34" y="31" width="52" height="8" rx="4" fill="${mix(a, -.18)}"/><circle cx="60" cy="10" r="5.5" fill="${mix(a, .4)}"/>`,
    beret: `<ellipse cx="57" cy="21" rx="25" ry="8.5" transform="rotate(-9 57 21)" fill="${a}"/><circle cx="57" cy="12" r="2.6" fill="${mix(a, -.2)}"/>`,
    band: `<path d="M36 33C50 26 70 26 84 33" stroke="${a}" stroke-width="6" fill="none"/><path d="M84 33l6 6" stroke="${a}" stroke-width="4" stroke-linecap="round"/>`
  }[hat] || '';
  // 몸통 기본형
  const T = fit === 'coat' ? 'M44 66C48 62 72 62 76 66L85 111C85 115 35 115 35 111Z'
          : fit === 'host' ? 'M45 66C49 62 71 62 75 66L88 106C88 110 32 110 32 106Z'
          : fit === 'sweater' ? 'M42 66C47 61 73 61 78 66L84 102C84 107 36 107 36 102Z'
          : 'M44 66C48 62 72 62 76 66L82 101C82 106 38 106 38 101Z';
  const deco = {
    coat: `<path d="M52 64L60 82L68 64" stroke="${dk}" stroke-width="2.5" fill="none"/><circle cx="56" cy="90" r="2" fill="${dk}"/><circle cx="64" cy="90" r="2" fill="${dk}"/><circle cx="56" cy="100" r="2" fill="${dk}"/><circle cx="64" cy="100" r="2" fill="${dk}"/><path d="M60 84V113" stroke="${dk}" stroke-width="1.5"/>`,
    hoodie: `<rect x="48" y="86" width="24" height="11" rx="5" fill="${dk}" opacity=".45"/><path d="M56 68l-1 12M64 68l1 12" stroke="${W}" stroke-width="1.8" stroke-linecap="round"/>`,
    blazer: `<path d="M53 64L60 86L67 64Z" fill="${W}"/><path d="M58 66h4l2 4-4 15-4-15z" fill="${a}"/><path d="M52 64L58 86M68 64L62 86" stroke="${dk}" stroke-width="2"/><circle cx="60" cy="94" r="2" fill="${dk}"/>`,
    varsity: `<path d="M50 64C54 70 66 70 70 64" stroke="${a}" stroke-width="4" fill="none"/><rect x="38" y="95" width="44" height="4" fill="${W}"/><rect x="38" y="99" width="44" height="3" fill="${a}"/><path d="M60 68V104" stroke="${dk}" stroke-width="1.5"/>`,
    cardigan: `<path d="M54 64h12L67 105H53Z" fill="${W}"/><circle cx="52" cy="78" r="1.8" fill="${dk}"/><circle cx="52" cy="88" r="1.8" fill="${dk}"/><circle cx="52" cy="98" r="1.8" fill="${dk}"/><path d="M53 64L60 72L67 64" stroke="${a}" stroke-width="2" fill="none"/>`,
    sweater: `<ellipse cx="60" cy="65" rx="10" ry="4" fill="${dk}" opacity=".5"/><path d="M38 99h44M38 102h44" stroke="${dk}" stroke-width="1.4" opacity=".6"/><path d="M60 82C55 77 55 73 58 73C59 73 60 74 60 75C60 74 61 73 62 73C65 73 65 77 60 82Z" fill="${a}"/>`,
    vest: `<path d="M44 66C48 62 72 62 76 66L82 101C82 106 38 106 38 101Z" fill="#F4F1FF"/><path d="M44 66L55 66 60 84 65 66 76 66 82 101C82 106 38 106 38 101Z" fill="${k}"/><path d="M60 67l-6-4v8zM60 67l6-4v8z" fill="${a}"/><circle cx="60" cy="90" r="1.8" fill="${dk}"/><circle cx="60" cy="98" r="1.8" fill="${dk}"/>`,
    overalls: `<path d="M44 66C48 62 72 62 76 66L82 101C82 106 38 106 38 101Z" fill="${W}"/><rect x="48" y="76" width="24" height="29" rx="3" fill="${k}"/><path d="M48 77L46 64M72 77L74 64" stroke="${k}" stroke-width="4"/><circle cx="51" cy="80" r="2" fill="${a}"/><circle cx="69" cy="80" r="2" fill="${a}"/><rect x="54" y="84" width="12" height="8" rx="2" fill="${dk}" opacity=".35"/>`,
    shirt: `<path d="M44 66C48 62 72 62 76 66L82 101C82 106 38 106 38 101Z" fill="#F4F1FF"/><path d="M58 66h4l2 4-4 16-4-16z" fill="${k}"/><rect x="66" y="74" width="8" height="7" rx="1" fill="none" stroke="#C9C6D8"/><path d="M71 71v6" stroke="${a}" stroke-width="2"/><path d="M38 96h44" stroke="${dk}" stroke-width="2"/>`,
    apron: `<path d="M48 72h24l4 33H44Z" fill="${W}"/><path d="M48 76C40 78 38 82 38 82M72 76C80 78 82 82 82 82" stroke="${W}" stroke-width="2"/><rect x="53" y="88" width="14" height="8" rx="2" fill="${a}" opacity=".6"/><ellipse cx="60" cy="65" rx="9" ry="3.5" fill="${W}"/>`,
    uniform: `<path d="M50 64C54 69 66 69 70 64" stroke="${dk}" stroke-width="4" fill="none"/>${[78, 88, 98].map(y => `<circle cx="54" cy="${y}" r="1.8" fill="${a}"/><circle cx="66" cy="${y}" r="1.8" fill="${a}"/>`).join('')}<path d="M71 75l1.5 3 3.3.4-2.4 2.3.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.3 3.3-.4z" fill="${a}"/>`,
    host: `<path d="M60 67l-7-5v10zM60 67l7-5v10z" fill="${a}"/><path d="M34 100C46 104 74 104 86 100" stroke="${W}" stroke-width="3" fill="none"/><circle cx="60" cy="80" r="1.6" fill="${W}"/><circle cx="60" cy="88" r="1.6" fill="${W}"/>`,
    mechanic: `<rect x="62" y="74" width="12" height="9" rx="2" fill="${dk}" opacity=".5"/><path d="M38 90h44" stroke="${dk}" stroke-width="3"/><rect x="56" y="88" width="8" height="5" rx="1" fill="#C9C6D8"/><path d="M60 66V88" stroke="${dk}" stroke-width="1.5"/>`,
    smock: `<path d="M44 66C48 62 72 62 76 66L82 101C82 106 38 106 38 101Z" fill="${lt}"/><path d="M50 64C54 69 66 69 70 64" stroke="${k}" stroke-width="4" fill="none"/><circle cx="50" cy="84" r="3" fill="#F28AA0"/><circle cx="68" cy="92" r="2.5" fill="#86C9C4"/><circle cx="58" cy="97" r="2" fill="#AE98EA"/><rect x="62" y="78" width="12" height="9" rx="2" fill="${k}"/>`,
    jersey: `<path d="M52 64L60 74L68 64" stroke="${W}" stroke-width="3" fill="none"/><path d="M41 72L39 102M79 72L81 102" stroke="${W}" stroke-width="3"/><circle cx="60" cy="88" r="7" fill="${W}"/><path d="M57 88h6M60 85v6" stroke="${a}" stroke-width="2"/>`,
    sparkle: `<path d="M53 64L58 104H62L67 64Z" fill="${lt}"/><path d="M53 64L56 80L50 80M67 64L64 80L70 80" stroke="${dk}" stroke-width="1.6" fill="none"/>${[[46, 90], [74, 84], [70, 98]].map(([x, y]) => `<path d="M${x} ${y - 4}l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z" fill="#FFD27A"/>`).join('')}`
  }[fit];
  const hood = fit === 'hoodie' ? `<ellipse cx="60" cy="64" rx="19" ry="8" fill="${dk}"/>` : '';
  const armPath = (sx, h, el) => `<path d="M${sx} 70Q${el ? el[0] + ' ' + el[1] : (sx + h[0]) / 2 + (h[1] < 70 ? (sx < 60 ? -4 : 4) : 0) + ' ' + ((70 + h[1]) / 2 + 4)} ${h[0]} ${h[1]}" stroke="${arm}" stroke-width="8.5" fill="none" stroke-linecap="round"/>`;
  const rightWave = pose === 'wave';
  const armL = armPath(45, L, E && E[0]), armR = armPath(75, R, E && E[1]);
  const hands = `<circle cx="${L[0]}" cy="${L[1]}" r="4.6" fill="${skin}"/>` + (rightWave ? '' : `<circle cx="${R[0]}" cy="${R[1]}" r="4.6" fill="${skin}"/>`);
  const glasses = hat === 'glasses' ? `<g fill="#fff" fill-opacity=".25" stroke="${ink}" stroke-width="1.8"><circle cx="51" cy="46" r="6.5"/><circle cx="69" cy="46" r="6.5"/></g><path d="M57.5 46h5" stroke="${ink}" stroke-width="1.8"/>` : '';
  return `<svg class="ch ${cls}" viewBox="-6 -4 132 136" role="img" aria-label="${d.name} (${t}) 캐릭터">
  <ellipse cx="60" cy="125" rx="30" ry="4.5" fill="#000" opacity=".2"/>
  <g class="bd">
    ${back}
    <g class="f1"><rect x="47" y="98" width="10" height="20" rx="4" fill="${fit === 'host' ? skin : '#5E5A7A'}"/><ellipse cx="51" cy="119" rx="8" ry="4.5" fill="${ink}"/></g>
    <g class="f2"><rect x="63" y="98" width="10" height="20" rx="4" fill="${fit === 'host' ? skin : '#5E5A7A'}"/><ellipse cx="69" cy="119" rx="8" ry="4.5" fill="${ink}"/></g>
    ${hood}
    <clipPath id="${id}"><path d="${T}"/></clipPath>
    <g clip-path="url(#${id})"><path d="${T}" fill="${k}"/>${deco}<path d="${T}" transform="translate(14 0)" fill="${dk}" opacity=".22"/></g>
    ${armL}${rightWave ? `<g class="ar">${armR}<circle cx="${R[0]}" cy="${R[1]}" r="4.6" fill="${skin}"/></g>` : armR}
    <rect x="55" y="58" width="10" height="8" rx="3" fill="${mix(skin, -.08)}"/>
    <circle cx="60" cy="42" r="24" fill="${skin}"/>
    <path d="M73 28a24 24 0 0 1 0 28" stroke="${mix(skin, -.12)}" stroke-width="5" fill="none" opacity=".6"/>
    <g class="ey"><ellipse cx="51" cy="46" rx="3.2" ry="3.8" fill="${ink}"/><ellipse cx="69" cy="46" rx="3.2" ry="3.8" fill="${ink}"/><circle cx="52.2" cy="44.6" r="1.2" fill="#fff"/><circle cx="70.2" cy="44.6" r="1.2" fill="#fff"/></g>
    <ellipse cx="44" cy="53" rx="4.5" ry="2.6" fill="#FF9DB0" opacity=".55"/><ellipse cx="76" cy="53" rx="4.5" ry="2.6" fill="#FF9DB0" opacity=".55"/>
    <path d="M56 54Q60 58 64 54" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${glasses}${front}${hats}
    <g transform="translate(${A[0]} ${A[1]})">${TOOL[tool](a)}</g>
    ${hands}
  </g></svg>`;
}
