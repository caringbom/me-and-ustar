{
const $ = id => document.getElementById(id);
const KEY = 'yeollim.last';
const bat = w => (w.charCodeAt(w.length - 1) - 0xAC00) % 28 > 0;
const ya = w => w + (bat(w) ? '이야' : '야'), ul = w => w + (bat(w) ? '을' : '를');
let S = { step: 0, ans: [], pct: null, pctType: null, guide: 'ENFP' };
const save = () => window.claude?.hot?.snapshot?.(() => S);
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } },
                set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} } };

/* ---------- home ---------- */
function drawHome() {
  // stars
  const st = $('stars'); st.setAttribute('viewBox', '0 0 100 100');
  let s = ''; for (let i = 0; i < 40; i++) { const x = (i * 37 % 100), y = (i * 53 % 44), r = (i % 3) * .15 + .2; s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.35 + (i % 4) * .15}"/>`; }
  st.innerHTML = s;
  // walkers
  const pick = ['ENFP', 'ISTJ', 'INFJ', 'ESTP', 'INTP', 'ESFJ'];
  const xs = ['12%', '88%', '28%', '72%', '6%', '94%'];
  $('walkers').innerHTML = pick.map((t, i) => `<div class="walker" style="--d:${i * 1.5}s;--x:${xs[i]}">${charSVG(t)}</div>`).join('');
  // districts
  $('dists').innerHTML = Object.entries(GROUPS).map(([g, v]) => `
    <div class="dist" style="--g:${v.c}"><h3>${v.name}</h3><p class="mute">${v.who} · ${v.desc}</p>
    <div class="row">${ORDER.filter(t => grp(t) === g).map(t => `<a class="tile" href="#${t.toLowerCase()}">${charSVG(t)}<b>${TYPES[t].name}</b><small>${t} · ${TYPES[t].title}</small></a>`).join('')}</div></div>`).join('');
  const last = store.get();
  if (last && TYPES[last.t]) { const l = $('lastRes'); l.hidden = false; l.innerHTML = `지난번에 만난 친구: <a href="#${last.t.toLowerCase()}">${TYPES[last.t].name} (${last.t}) 다시 보기</a>`; }
}

/* ---------- test ---------- */
function drawQ() {
  const q = QUESTIONS[S.step], n = QUESTIONS.length;
  $('qn').textContent = `${S.step + 1} / ${n} · ${AXIS_NAME[q.a]}`;
  $('qq').textContent = q.q; $('qa').textContent = q.A; $('qb').textContent = q.B;
  $('prog').style.width = (S.step / n * 100) + '%';
  $('mini').style.left = `calc(${S.step / n} * (100% - 84px) + 33px)`;
  document.querySelectorAll('.scale button').forEach(b => b.classList.toggle('on', S.ans[S.step] === +b.dataset.v));
  $('back').disabled = S.step === 0; $('back').style.visibility = S.step ? 'visible' : 'hidden';
}
function answer(v) {
  S.ans[S.step] = v; save();
  if (S.step < QUESTIONS.length - 1) { S.step++; drawQ(); }
  else finish();
}
function compute() {
  const sum = [0, 0, 0, 0], first = [0, 0, 0, 0];
  QUESTIONS.forEach((q, i) => { const v = [2, 1, -1, -2][S.ans[i]] ?? 0; sum[q.a] += v; if (!first[q.a]) first[q.a] = v; });
  const t = sum.map((s, i) => AXES[i][(s > 0 || (s === 0 && first[i] > 0)) ? 0 : 1]).join('');
  const pct = sum.map(s => Math.round((s + 6) / 12 * 100));
  return { t, pct };
}
function finish() {
  const { t, pct } = compute();
  S.pct = pct; S.pctType = t; save();
  store.set({ t, pct });
  const d = TYPES[t], ov = $('door');
  $('doorChar').innerHTML = charSVG(t);
  $('doorTitle').textContent = `안녕, 나는 ${ya(d.name)}!`;
  $('doorSub').textContent = `${t} · ${GROUPS[grp(t)].name}의 ${d.title}. 당신을 닮은 친구가 문 밖으로 나왔어요.`;
  ov.hidden = false; ov.classList.remove('open');
  requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('open')));
  setTimeout(() => $('meet').focus(), 50);
  $('meet').onclick = () => { ov.hidden = true; S.step = 0; S.ans = []; save(); location.hash = t.toLowerCase(); };
}

/* ---------- result ---------- */
const mini = t => `<a class="pair" href="#${t.toLowerCase()}">${charSVG(t)}<div><b>${TYPES[t].name} · ${t}</b>`;
function pairCol(me, ctx) {
  const r = rank(me, ctx), C = CTX[ctx];
  return `<div class="pcol g"><h3>${C.good}<i>추천</i></h3>${r.best.map(x => mini(x.t) + x.why.map(w => `<p>${w}</p>`).join('') + '</div></a>').join('')}</div>
  <div class="pcol c"><h3>${C.care}<i>조심</i></h3>${r.care.map(x => mini(x.t) + x.why.map(w => `<p>${w}</p>`).join('') + '</div></a>').join('')}<p class="tip">${C.tip}</p></div>`;
}
function drawResult(t) {
  const d = TYPES[t], g = GROUPS[grp(t)], hasPct = S.pctType === t && S.pct;
  const axes = AXES.map((a, i) => {
    const p = hasPct ? S.pct[i] : (t[i] === a[0] ? 100 : 0), on0 = t[i] === a[0];
    return `<div class="ax"><span class="${on0 ? 'on' : ''}">${a[0]} ${LETTER[a[0]]}</span><div class="b">${hasPct ? `<i style="${on0 ? 'left:0;width:' + p : 'right:0;width:' + (100 - p)}%"></i>` : `<i style="${on0 ? 'left:0' : 'right:0'};width:50%"></i>`}</div><span class="r ${on0 ? '' : 'on'}">${LETTER[a[1]]} ${a[1]}</span></div>`;
  }).join('');
  const roles = ['boss', 'peer', 'team'].map(c => {
    const r = rank(t, c), C = CTX[c];
    return `<div class="card"><h3>${C.label}로 만나면</h3>
      <p class="mute" style="margin-bottom:10px">${C.good}</p>${r.best.map(x => mini(x.t) + `<p>${x.why[0]}</p></div></a>`).join('')}
      <p class="mute" style="margin:14px 0 10px">${C.care}</p>${mini(r.care[0].t) + `<p>${r.care[0].why[0]}</p></div></a>`}
      <p class="tip">${C.tip}</p></div>`;
  }).join('');
  const el = $('result');
  el.style.setProperty('--k', d.c);
  el.innerHTML = `
  <div class="band rhead"><div class="wrap">
    <div class="pic">${charSVG(t)}</div>
    <div>
      <div class="ty">${t} · ${hasPct ? '나의 테스트 결과' : '캐릭터 둘러보기'}</div>
      <h1>${d.name}, ${d.title}</h1>
      <span class="dist">${g.name} · ${g.who}</span>
      <p class="line">${d.line}</p>
      <div class="axes">${axes}</div>
      ${hasPct ? '' : '<p class="mute" style="margin-top:12px">내 결과가 궁금하다면 <a href="#test">3분 테스트</a>로 확인해 보세요.</p>'}
    </div>
  </div></div>
  <div class="secnav"><div class="scroll"><a href="#s-me">나를 알아가기</a><a href="#s-job">커리어 진로</a><a href="#s-love">연애·친구</a><a href="#s-fam">가족</a><a href="#s-work">직장 관계</a><a href="#s-cmp">1:1 궁합</a></div></div>

  <div class="band sec" id="s-me"><div class="wrap">
    <h2>이런 순간, 있었죠?</h2><p class="mute">${ul(d.name)} 닮은 당신에게</p>
    <div class="grid2">
      <div class="card"><h3>공감</h3><p>${d.empathy}</p></div>
      <div class="card"><h3>당신의 빛</h3><div class="chips">${d.strengths.map(x => `<span>${x}</span>`).join('')}</div>
        <h3 style="margin-top:18px">한 걸음 더</h3><p>${d.growth}</p></div>
    </div>
    <div class="quote" style="margin-top:16px">${charSVG(t)}<p>${d.cheer}</p></div>
  </div></div>

  <div class="band sec" id="s-job" style="background:var(--bg2)"><div class="wrap">
    <h2>커리어 진로 상담</h2><p class="mute">강점이 자연스럽게 쓰이는 일과 환경이에요. 유형보다 경험과 흥미가 먼저라는 걸 잊지 마세요.</p>
    <div class="jobs">${d.jobs.map(j => `<div>${j}</div>`).join('')}</div>
    <div class="env" style="margin-top:14px"><div class="ok"><b>잘 맞는 환경</b>${d.fit}</div><div class="no"><b>에너지가 빨리 닳는 환경</b>${d.avoid}</div></div>
    <div class="card" style="margin-top:14px;background:var(--panel)"><h3>내가 리더가 된다면</h3><p>${d.leader}</p></div>
  </div></div>

  <div class="band sec" id="s-love"><div class="wrap">
    <h2>연애·친구 궁합</h2><p class="mute">${d.love}</p>
    <div class="pairs">${pairCol(t, 'love')}</div>
  </div></div>

  <div class="band sec" id="s-fam" style="background:var(--bg2)"><div class="wrap">
    <h2>가족 관계</h2><p class="mute">부모님, 형제자매, 함께 사는 사람과의 거리 조절법</p>
    <div class="pairs">${pairCol(t, 'family')}</div>
  </div></div>

  <div class="band sec" id="s-work"><div class="wrap">
    <h2>직장에서: 상사 · 동료 · 팀원</h2><p class="mute">같은 사람도 위치에 따라 궁합이 달라져요.</p>
    <div class="roles">${roles}</div>
  </div></div>

  <div class="band sec" id="s-cmp" style="background:var(--bg2)"><div class="wrap">
    <h2>그 사람과 나, 1:1 궁합</h2><p class="mute">떠오르는 사람의 유형을 골라 보세요.</p>
    <div class="compare">
      <div><label for="other" class="mute">상대의 유형</label><br><select id="other">${ORDER.map(o => `<option value="${o}">${o} · ${TYPES[o].name}</option>`).join('')}</select>
        <div id="otherPic" style="max-width:180px;margin-top:12px"></div></div>
      <div id="cmpOut"></div>
    </div>
  </div></div>

  <div class="band"><div class="wrap share">
    <button class="btn main" id="copy">결과 복사하기</button>
    <a class="btn ghost" href="#test" id="retake">다시 테스트</a>
    <a class="btn ghost" href="#doors">다른 문 둘러보기</a>
    <span class="mute" id="copied" aria-live="polite"></span>
  </div></div>`;

  const other = $('other'), best = rank(t, 'love').best[0].t;
  other.value = best;
  const cmp = () => {
    const o = other.value;
    $('otherPic').innerHTML = charSVG(o);
    $('cmpOut').innerHTML = `<h3>${d.name}(${t}) × ${TYPES[o].name}(${o})</h3>` + Object.keys(CTX).map(c => {
      const h = harmony(t, o, c), lv = h.r >= .75 ? '아주 잘 맞아요' : h.r >= .55 ? '잘 맞아요' : h.r >= .35 ? '맞춰 가요' : '노력이 필요해요';
      return `<div class="hrow"><span>${CTX[c].label}</span><div class="b"><i style="width:${Math.round(h.r * 100)}%"></i></div><b>${lv}</b></div>`;
    }).join('') + (() => { const h = harmony(t, o, 'love'); return `<div class="card" style="margin-top:14px;background:var(--panel)"><p><b>잘 통하는 점</b> · ${h.good}</p><p><b>맞춰 갈 점</b> · ${h.care}</p></div>`; })();
  };
  other.onchange = cmp; cmp();
  $('copy').onclick = async () => {
    const r = rank(t, 'love');
    const txt = `[열림] 나를 닮은 캐릭터: ${d.name} (${t}) · ${d.title}\n${d.line}\n강점: ${d.strengths.join(', ')}\n추천 진로: ${d.jobs.join(', ')}\n잘 맞는 유형: ${r.best.map(x => x.t).join(', ')}\n"${d.cheer}"`;
    try { await navigator.clipboard.writeText(txt); $('copied').textContent = '복사했어요. 친구에게 붙여 넣어 보세요.'; }
    catch { $('copied').textContent = '이 화면에서는 복사가 막혀 있어요.'; }
  };
  $('retake').onclick = () => { S.step = 0; S.ans = []; save(); };
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.slice(1).toLowerCase(), T = h.toUpperCase();
  const show = id => ['home', 'test', 'result'].forEach(x => $(x).hidden = x !== id);
  if (TYPES[T]) { show('result'); drawResult(T); window.scrollTo(0, 0); document.title = `${TYPES[T].name} (${T}) · 열림`; }
  else if (h === 'test') {
    show('test'); if (S.step >= QUESTIONS.length) S.step = 0;
    S.guide = S.guide || 'ENFP'; $('mini').innerHTML = charSVG(S.guide, 'walk'); drawQ(); window.scrollTo(0, 0); document.title = '3분 테스트 · 열림';
  } else { show('home'); document.title = '열림 MBTI 캐릭터'; if (h) $(h)?.scrollIntoView(); else window.scrollTo(0, 0); }
}

function start(data) {
  if (data && Array.isArray(data.ans)) S = { ...S, ...data };
  S.guide = ORDER[Math.floor(Math.random() * 16)];
  drawHome();
  document.querySelectorAll('.scale button').forEach(b => b.addEventListener('click', () => answer(+b.dataset.v)));
  $('back').addEventListener('click', () => { if (S.step > 0) { S.step--; drawQ(); save(); } });
  addEventListener('keydown', e => { if (!$('test').hidden && $('door').hidden && /^[1-4]$/.test(e.key)) answer(+e.key - 1); });
  addEventListener('hashchange', route);
  route();
}
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
}
