/* 열림 캐릭터 문법: 몸 색 = 구역, E/I = 팔(활짝 / 등불), N/S = 머리(별 안테나 / 새싹), T/F = 얼굴(안경 / 볼터치·하트), J/P = 소품(목도리 / 가방) */
const mix = (h, k) => {
  const n = parseInt(h.slice(1), 16), t = k < 0 ? 0 : 255, p = Math.abs(k);
  const f = v => Math.round(v + (t - v) * p);
  return '#' + ((1 << 24) | (f(n >> 16) << 16) | (f(n >> 8 & 255) << 8) | f(n & 255)).toString(16).slice(1);
};
let _uid = 0;
function charSVG(t, cls = '') {
  const d = TYPES[t], c = d.c, dk = mix(c, -.38), lt = mix(c, .5), id = 'k' + (++_uid);
  const E = t[0] === 'E', N = t[1] === 'N', T = t[2] === 'T', J = t[3] === 'J';
  const body = E ? 'M60 32C92 32 104 56 104 82C104 106 86 118 60 118C34 118 16 106 16 82C16 56 28 32 60 32Z'
                 : 'M60 28C86 28 96 52 96 80C96 105 82 118 60 118C38 118 24 105 24 80C24 52 34 28 60 28Z';
  const y0 = E ? 33 : 29, ey = E ? 72 : 70;
  const head = N
    ? `<path d="M60 ${y0}C60 20 66 15 71 11" stroke="${dk}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M71 2l2.6 5.2 5.7.8-4.1 4 1 5.7-5.2-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z" fill="#FFD27A" stroke="#E8A93A" stroke-width="1"/>`
    : `<path d="M60 ${y0}V17" stroke="#3E8E5A" stroke-width="3" stroke-linecap="round"/><path d="M60 19C53 10 44 11 43 15C47 21 55 21 60 19Z" fill="#7BD389"/><path d="M60 17C66 8 75 9 76 13C72 19 65 19 60 17Z" fill="#A6E8B0"/>`;
  const armsBack = E
    ? `<path d="M26 80C15 72 10 62 12 52" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><g class="ar"><path d="M94 80C105 72 110 62 108 52" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/></g>`
    : '';
  const armsFront = E ? '' :
    `<path d="M30 92C38 101 46 102 53 98" stroke="${mix(c, -.18)}" stroke-width="8" fill="none" stroke-linecap="round"/>
     <g class="lan"><circle cx="101" cy="112" r="13" fill="#FFD27A" opacity=".28"/><path d="M90 86C98 94 101 100 101 104" stroke="${mix(c, -.12)}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M96 105h10" stroke="#6B4A36" stroke-width="2"/><rect x="95" y="105" width="12" height="14" rx="3" fill="#FFD27A" stroke="#E8A93A" stroke-width="1.5"/><path d="M99 109v6M103 109v6" stroke="#E8A93A" stroke-width="1"/></g>`;
  const face = `<g class="ey"><circle cx="48" cy="${ey}" r="5" fill="#1B1B2F"/><circle cx="72" cy="${ey}" r="5" fill="#1B1B2F"/><circle cx="49.6" cy="${ey - 1.6}" r="1.6" fill="#fff"/><circle cx="73.6" cy="${ey - 1.6}" r="1.6" fill="#fff"/></g>
    <path d="M54 ${ey + 12}Q60 ${ey + 17} 66 ${ey + 12}" stroke="#1B1B2F" stroke-width="2.6" fill="none" stroke-linecap="round"/>` +
    (T ? `<g fill="#fff" fill-opacity=".18" stroke="#1B1B2F" stroke-width="2.4"><circle cx="48" cy="${ey}" r="9.5"/><circle cx="72" cy="${ey}" r="9.5"/></g><path d="M57.5 ${ey}h5" stroke="#1B1B2F" stroke-width="2.4"/>`
       : `<ellipse cx="38" cy="${ey + 10}" rx="6" ry="3.5" fill="#FF6F91" opacity=".65"/><ellipse cx="82" cy="${ey + 10}" rx="6" ry="3.5" fill="#FF6F91" opacity=".65"/><path class="ht" d="M92 44C86 39 86 34 89 34C90.5 34 92 35.5 92 37C92 35.5 93.5 34 95 34C98 34 98 39 92 44Z" fill="#FF6F91"/>`);
  const prop = J
    ? `<path d="M${E ? 22 : 28} 96C44 105 76 105 ${E ? 98 : 92} 96L${E ? 99 : 93} 104C76 113 44 113 ${E ? 21 : 27} 104Z" fill="#FFD27A"/><path d="M${E ? 22 : 28} 99.5C44 108 76 108 ${E ? 98 : 92} 99.5" stroke="#E8A93A" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/><path d="M70 106l3 13 8-2-3-12z" fill="#F2B24A"/>`
    : `<path d="M${E ? 22 : 28} 66C${E ? 16 : 22} 80 ${E ? 18 : 24} 92 ${E ? 24 : 30} 100" stroke="#6B4A36" stroke-width="3.5" fill="none"/><rect x="${E ? 10 : 15}" y="96" width="24" height="18" rx="5" fill="#A0704C"/><path d="M${E ? 10 : 15} 101h24" stroke="#7A5236" stroke-width="2"/><circle cx="${E ? 22 : 27}" cy="104" r="2" fill="#FFD27A"/>`;
  return `<svg class="ch ${cls}" viewBox="-6 -4 132 136" role="img" aria-label="${d.name} (${t}) 캐릭터">
    <ellipse cx="60" cy="125" rx="34" ry="5" fill="#000" opacity=".22"/>
    <g class="bd">
      ${head}${armsBack}
      <g class="ft"><ellipse class="f1" cx="45" cy="117" rx="10" ry="6" fill="${dk}"/><ellipse class="f2" cx="75" cy="117" rx="10" ry="6" fill="${dk}"/></g>
      <clipPath id="${id}"><path d="${body}"/></clipPath>
      <g clip-path="url(#${id})"><path d="${body}" fill="${c}"/><ellipse cx="98" cy="92" rx="32" ry="52" fill="${dk}" opacity=".42"/><ellipse cx="58" cy="98" rx="24" ry="17" fill="${lt}" opacity=".45"/></g>
      <path d="M33 62C37 49 45 41 56 37" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${face}${prop}${armsFront}
    </g></svg>`;
}

/* 관계 점수 */
function pairScore(me, o, ctx, kind) {
  const w = CTX[ctx][kind];
  let s = 0; const parts = [];
  for (let i = 0; i < 4; i++) {
    const same = me[i] === o[i], v = w[i][same ? 0 : 1];
    s += v; parts.push({ i, same, v });
  }
  if (kind === 'b' && CTX[ctx].bossJ && o[3] === 'J') { s += CTX[ctx].bossJ; parts.push({ i: 'J', v: CTX[ctx].bossJ }); }
  return { s, parts };
}
const phrase = (me, o, p) => p.i === 'J' ? BOSSJ : p.same ? SAME[p.i][me[p.i]] : DIFF[p.i][me[p.i]];
function rank(me, ctx) {
  const tie = o => ((me.charCodeAt(0) * 7 + [...o].reduce((a, ch) => a + ch.charCodeAt(0) * 3, 0)) % 13) / 1000;
  const others = ORDER.filter(t => t !== me);
  const best = others.map(o => ({ o, ...pairScore(me, o, ctx, 'b') }))
    .sort((a, b) => (b.s + tie(b.o)) - (a.s + tie(a.o))).slice(0, 2);
  const care = others.filter(o => !best.some(b => b.o === o)).map(o => ({ o, ...pairScore(me, o, ctx, 'c') }))
    .sort((a, b) => (b.s + tie(b.o)) - (a.s + tie(a.o))).slice(0, 2);
  const top = (x, n) => x.parts.filter(p => p.v > 0).sort((a, b) => b.v - a.v).slice(0, n).map(p => phrase(me, x.o, p));
  return { best: best.map(x => ({ t: x.o, why: top(x, 2) })), care: care.map(x => ({ t: x.o, why: top(x, 1) })) };
}
function harmony(me, o, ctx) {
  const w = CTX[ctx].b, max = w.reduce((a, x) => a + Math.max(...x), 0) + (CTX[ctx].bossJ || 0);
  const { s, parts } = pairScore(me, o, ctx, 'b');
  const top = parts.filter(p => p.v > 0).sort((a, b) => b.v - a.v)[0];
  const diffs = parts.filter(p => p.i !== 'J' && !p.same).sort((a, b) => w[b.i][1] - w[a.i][1]);
  return { r: s / max, good: top ? phrase(me, o, top) : '', care: diffs[0] ? DIFF[diffs[0].i][me[diffs[0].i]] : '서로 비슷해서 편하지만, 같은 약점도 공유해요. 서로에게 없는 시선을 가진 친구를 함께 두세요.' };
}
