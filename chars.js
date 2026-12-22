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
