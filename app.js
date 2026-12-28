{
const C = window.INVITE, $ = i => document.getElementById(i), W = '일월화수목금토';
const demo = !C.endpoint || /claude/i.test(location.hostname);   // 클로드 미리보기에서는 외부 전송이 막혀 시연만
const store = { get(k){ try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k,v){ try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const toast = t => { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => $('toast').classList.remove('on'), 2200); };
const copy = async (t, ok) => { try { await navigator.clipboard.writeText(t); toast(ok); } catch { toast(t); } };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
// 어느 나라에서 열어도 한국 날짜로 표시
const kst = iso => { const d = new Date(new Date(iso).getTime() + 324e5); return { y:d.getUTCFullYear(), m:d.getUTCMonth()+1, d:d.getUTCDate(), w:d.getUTCDay() }; };

/* ── 음악 ── */
const bgm = $('bgm'), snd = $('snd'); bgm.src = C.music;
let want = true, fade;
const play = () => bgm.play().then(() => { let v = 0; clearInterval(fade); try { bgm.volume = 0; } catch {}
  fade = setInterval(() => { v = Math.min(1, v + .03); bgm.volume = v; if (v >= 1) clearInterval(fade); }, 90); return true; }).catch(() => false);
bgm.onplay = () => { snd.classList.add('on'); snd.setAttribute('aria-label', '배경음악 끄기'); };
bgm.onpause = () => { snd.classList.remove('on'); snd.setAttribute('aria-label', '배경음악 켜기'); };
snd.onclick = () => { want = bgm.paused; want ? play() : bgm.pause(); };
document.addEventListener('visibilitychange', () => document.hidden ? bgm.pause() : want && opened && play());

/* ── 문 ── 0(닫힘)~1(통과) 진행도 하나로 모든 움직임을 그림 */
let opened = false, prog = 0, raf = 0, drag = null;
const intro = $('intro'), cam = $('cam'), q1 = s => intro.querySelector(s), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ease = t => t < .5 ? 4*t*t*t : 1 - (-2*t+2)**3/2, seg = (p,a,b) => Math.max(0, Math.min(1, (p-a)/(b-a)));
const soft = t => t*t*(3-2*t);
const door = p => { prog = p; const o = seg(p,0,.68), z = soft(seg(p,.5,1)), out = 1 - soft(seg(p,.7,1)), a = 88*Math.sin(o*Math.PI/2);
  q1('.leaf.l').style.transform = `rotateY(${a}deg)`; q1('.leaf.r').style.transform = `rotateY(${-a}deg)`;
  intro.style.setProperty('--sh', .55*o); q1('.seam').style.display = p > 0 ? 'none' : '';
  q1('.glow').style.opacity = 1 - seg(p,.1,.46); q1('.floor i').style.opacity = seg(p,0,.35);
  q1('.names').style.opacity = 1 - seg(p,.02,.25);
  cam.style.transform = calm ? '' : `scale(${(1 + 1.1*z).toFixed(4)})`; cam.style.opacity = $('fall').style.opacity = out;
  if (opened && p > .8) document.body.classList.remove('shut'); };   // 문이 사라지는 동안 글자가 이어서 떠오름
const glide = (to, ms, done) => { cancelAnimationFrame(raf); const from = prog, t0 = performance.now();
  const f = t => { const k = Math.min(1, Math.max(0, (t-t0)/ms)); door(from + (to-from)*(from > .05 || to === 0 ? 1-(1-k)**2 : ease(k))); k < 1 ? raf = requestAnimationFrame(f) : done && done(); }; raf = requestAnimationFrame(f); };
const open = async () => { if (opened) return; opened = true;
  glide(1, 3800*(1 - prog*.5), () => { intro.hidden = true; });
  if (want && bgm.paused && !await play()) addEventListener('click', e => { if (!e.target.closest('#snd') && want && bgm.paused) play(); }, { once: true, capture: true }); };
intro.onpointerdown = e => { if (opened) return; cancelAnimationFrame(raf); drag = { x: e.clientX, y: e.clientY, p: prog, far: 0 }; intro.setPointerCapture(e.pointerId); };
intro.onpointermove = e => { if (!drag || opened) return; const d = Math.hypot(e.clientX - drag.x, e.clientY - drag.y); drag.far = Math.max(drag.far, d);
  if (drag.far > 8) door(Math.min(.5, drag.p + d/(intro.clientWidth*1.5))); };
intro.onpointerup = () => { if (!drag) return; const d = drag; drag = null; if (d.far <= 8 || prog > .14) open(); else glide(0, 500); };
intro.onpointercancel = () => { drag = null; if (!opened) glide(0, 500); };
intro.onclick = e => { if (e.detail === 0) open(); };   // 키보드
$('again').onclick = () => { scrollTo(0, 0); opened = false; door(0); intro.hidden = false; document.body.classList.add('shut'); };
scrollTo(0, 0); if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

for (let i = 0; i < 16; i++) { const e = el('i'), r = Math.random; e.style.cssText = `left:${(i+r())*6.2}%;scale:${.6+r()*.7};animation-duration:${9+r()*8}s,${2.4+r()*2}s;animation-delay:${-r()*15}s,${-r()*3}s`; $('fall').append(e); }

/* ── 내용 ── */
$('hh').textContent = C.hall;
document.querySelectorAll('[data-t=couple]').forEach(e => e.textContent = `${C.groom.name} · ${C.bride.name}`);
[[C.groom,'아들'],[C.bride,'딸']].forEach(([p,r]) => { const d = el('div'); d.append(`${[p.father,p.mother].filter(Boolean).join(' · ')}의 ${r}`, el('b','',p.name)); $('fam').append(d); });
[[C.groom,'신랑'],[C.bride,'신부']].forEach(([p,r]) => { if (p.tel) { const a = el('a','b',`${r}에게 전화`); a.href = 'tel:' + p.tel; $('tel').append(a); } });
if (C.hall) $('hall').append(document.createElement('br'), C.hall);
$('vt').textContent = C.venueTel; $('vt').href = 'tel:' + C.venueTel; $('vt').style.color = 'inherit';
$('bp').textContent = C.bus.place; $('bt').textContent = C.bus.time; $('bb').textContent = C.bus.back;
const w = kst(C.date), dl = kst(C.bus.deadline);
$('bd').textContent = `${dl.m}월 ${dl.d}일 ${W[dl.w]}요일까지`;
[...W].forEach(c => $('cal').append(el('i','',c)));
const first = new Date(Date.UTC(w.y, w.m-1, 1)).getUTCDay(), last = new Date(Date.UTC(w.y, w.m, 0)).getUTCDate();
for (let i = 0; i < first; i++) $('cal').append(el('span'));
for (let d = 1; d <= last; d++) $('cal').append(el('span', d === w.d ? 'x' : (first+d-1)%7 === 0 ? 's' : '', String(d)));
const t0 = kst(Date.now()), left = Math.round((Date.UTC(w.y,w.m-1,w.d) - Date.UTC(t0.y,t0.m-1,t0.d)) / 864e5);
$('dday').textContent = left > 0 ? `두 사람의 결혼식이 ${left}일 남았습니다` : left === 0 ? '오늘, 두 사람이 결혼합니다' : '함께해 주신 모든 분께 고맙습니다';
$('bnote').textContent = C.bus.note; $('bnw').hidden = !C.bus.note;
if (C.accounts.length) { $('gift').hidden = false;
  [...new Set(C.accounts.map(a => a.side))].forEach(side => { const d = el('details'); d.append(el('summary','',side)); $('acc').append(d);
    C.accounts.filter(a => a.side === side).forEach(a => { const r = el('div','r'), g = el('div');
      r.append(a.who, document.createElement('br')); r.append(el('span', a.no ? '' : 'soft', a.no ? `${a.bank} ${a.no}` : '계좌번호 준비 중')); 
      const b = el('button','b','계좌 복사'); b.type = 'button'; b.disabled = !a.no; b.onclick = () => copy(`${a.bank} ${a.no}`, '계좌번호를 복사했습니다'); g.append(b);
      if ('kakaopay' in a) { const ok = /^https:\/\/(qr|link)\.kakaopay\.com\//.test(a.kakaopay), k = el(ok ? 'a' : 'button', 'b kp', ok ? '카카오페이 송금' : '카카오페이 준비 중'); if (ok) { k.href = a.kakaopay; k.target = '_blank'; k.rel = 'noopener'; } else { k.type = 'button'; k.disabled = true; } g.append(k); }
      r.append(g); d.append(r); }); }); }
$('copyad').onclick = () => copy('대구광역시 동구 동촌로 87', '주소를 복사했습니다');
$('share').onclick = async () => { if (navigator.share) try { return await navigator.share({ title: document.title, url: location.href }); } catch (e) { if (e.name === 'AbortError') return; } copy(location.href, '링크를 복사했습니다'); };
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
document.querySelectorAll('.rise').forEach(e => io.observe(e));

/* ── 사진첩 ── */
const reel = $('reel'), box = $('box');
C.photos.forEach((p, i) => { const b = el('button'), im = el('img'); b.type = 'button'; im.src = 'img/' + p; im.alt = `웨딩 사진 ${i+1}`; b.append(im); b.onclick = () => { box.querySelector('img').src = im.src; box.showModal(); }; reel.append(b); });
box.onclick = () => box.close();
let cur = 0; const n = C.photos.length;
const mark = () => { const mid = reel.getBoundingClientRect().left + reel.clientWidth/2; let best = 1e9;
  [...reel.children].forEach((c,i) => { const r = c.getBoundingClientRect(), d = Math.abs(r.left + r.width/2 - mid); if (d < best) { best = d; cur = i; } }); $('pn').textContent = `${cur+1} / ${n}`; };
const to = i => { const c = reel.children[Math.max(0, Math.min(n-1, i))]; reel.scrollTo({ left: c.offsetLeft - reel.offsetLeft - (reel.clientWidth - c.offsetWidth)/2, behavior: 'smooth' }); };
reel.onscroll = mark; $('pv').onclick = () => to(cur-1); $('nx').onclick = () => to(cur+1); $('pn').textContent = `1 / ${n}`;
reel.onkeydown = e => { const s = { ArrowLeft:-1, ArrowRight:1 }[e.key]; if (s) { e.preventDefault(); to(cur+s); } };

/* ── 서버 통신 ── (Apps Script 는 사전요청을 받지 않으므로 단순 요청만 사용) */
if (demo) document.querySelectorAll('[data-demo]').forEach(e => e.hidden = false);
let demoRow = null;
const call = async body => {
  if (demo) { await new Promise(r => setTimeout(r, 500));
    if (body.a === 'bus.save') demoRow = { name: body.name, p4: body.p4, count: body.count };
    if (body.a === 'bus.cancel') demoRow = null;
    if (body.a === 'bus.find') return demoRow && demoRow.name === body.name && demoRow.p4 === body.p4 ? { ok: 1, count: demoRow.count } : { ok: 0, err: 'none' };
    return { ok: 1 }; }
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), body.a === 'photo' ? 180000 : 40000);
  try { const r = await fetch(C.endpoint, { method: 'POST', body: JSON.stringify(body), signal: ctl.signal }); return await r.json(); } finally { clearTimeout(tm); } };

/* ── 버스 ── */
let cnt = 1, find = false, mine = demo ? null : store.get('bus'), busy = false;
const closed = () => Date.now() > new Date(C.bus.deadline);
const say = (t, bad) => { $('bmsg').textContent = t; $('bmsg').className = 'msg' + (bad ? ' bad' : ''); };
const ERR = { none: '신청 내역을 찾지 못했습니다. 성명과 번호를 확인해 주세요.', closed: '신청이 마감되었습니다. 신랑이나 신부에게 연락해 주세요.', input: '입력한 내용을 다시 확인해 주세요.' };
const NET = '연결이 원활하지 않습니다. 잠시 후 다시 눌러 주세요.';
const draw = () => { const off = closed();
  $('bdone').hidden = !mine; $('bform').hidden = !!mine || off;
  if (mine) { $('bdone').querySelector('b').textContent = `${mine.name} 님, ${mine.count}명 신청되었습니다`;
    $('bdone').querySelector('p').textContent = off ? '신청이 마감되어 수정은 신랑이나 신부에게 연락해 주세요.' : `${dl.m}월 ${dl.d}일까지 수정할 수 있습니다.`; $('bdone').querySelector('.two').hidden = off; }
  else if (off) say(ERR.closed);
  $('bc').textContent = cnt + '명'; $('bcw').hidden = find;
  $('bgo').textContent = find ? '신청 확인하기' : '버스 신청하기'; $('bfind').textContent = find ? '새로 신청하기' : '이미 신청하셨나요? 신청 확인하기'; };
$('bm').onclick = () => { cnt = Math.max(1, cnt-1); draw(); }; $('ba').onclick = () => { cnt = Math.min(10, cnt+1); draw(); };
$('bfind').onclick = () => { find = !find; say(''); draw(); };
$('bp4').oninput = e => e.target.value = e.target.value.replace(/\D/g, '');
$('bform').onsubmit = async e => { e.preventDefault(); if (busy) return;
  const name = $('bn').value.replace(/\s+/g, ''), p4 = $('bp4').value;
  if (!name) { say('성명을 적어 주세요.', 1); return $('bn').focus(); }
  if (!/^\d{4}$/.test(p4)) { say('휴대폰 번호 뒤 4자리를 적어 주세요.', 1); return $('bp4').focus(); }
  busy = true; $('bgo').disabled = true; say('확인하고 있습니다');
  try { const r = await call({ a: find ? 'bus.find' : 'bus.save', name, p4, count: cnt });
    if (r.ok) { mine = { name, p4, count: find ? r.count : cnt }; cnt = mine.count; find = false; if (!demo) store.set('bus', mine); say(''); } else say(ERR[r.err] || NET, 1);
  } catch { say(NET, 1); } busy = false; $('bgo').disabled = false; draw(); };
$('bedit').onclick = () => { $('bn').value = mine.name; $('bp4').value = mine.p4; cnt = mine.count; mine = null; draw(); say('인원을 고친 뒤 신청 버튼을 눌러 주세요.'); };
let sure; $('bdel').onclick = async () => { const b = $('bdel');
  if (!sure) { b.textContent = '정말 취소할까요?'; sure = setTimeout(() => { sure = 0; b.textContent = '취소'; }, 4000); return; }
  clearTimeout(sure); sure = 0; b.disabled = true;
  try { const r = await call({ a: 'bus.cancel', name: mine.name, p4: mine.p4 });
    if (r.ok || r.err === 'none') { mine = null; if (!demo) store.set('bus', null); $('bform').reset(); cnt = 1; draw(); say('신청을 취소했습니다.'); } else say(ERR[r.err] || NET, 1);
  } catch { say(NET, 1); } b.disabled = false; b.textContent = '취소'; };
draw();

/* ── 사진 보내기 ── */
const Q = []; let live = 0, wake = null;
const read = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
// 15MB 까지는 원본 그대로, 넘으면 긴 변 4096px 로 줄여 전송
const slim = async f => { if (f.size <= 15e6) return f; try { const b = await createImageBitmap(f), k = Math.min(1, 4096/Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = b.width*k; c.height = b.height*k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); b.close();
  return await new Promise(r => c.toBlob(x => r(x || f), 'image/jpeg', .92)); } catch { return f; } };
const show = () => { const ok = Q.filter(q => q.s === 'ok').length, no = Q.filter(q => q.s === 'no').length, all = ok + no === Q.length;
  document.querySelector('.bar i').style.width = (Q.length ? ok/Q.length*100 : 0) + '%';
  $('pmsg').textContent = !all ? `${Q.length}장 중 ${ok}장 전송. 화면을 켜 두세요.` : no ? `${ok}장을 보냈고 ${no}장은 보내지 못했습니다.` : demo ? `사진 ${ok}장으로 전송 화면을 시연했습니다.` : `사진 ${ok}장을 잘 받았습니다. 고맙습니다!`;
  $('retry').hidden = !all || !no; $('pick').textContent = Q.length ? '사진 더 고르기' : '사진 고르기';
  if (all && wake) { wake.release().catch(() => {}); wake = null; } };
const work = async () => { if (live >= 2) return; const q = Q.find(x => x.s === 'wait'); if (!q) return; live++; q.s = 'up';
  for (let i = 0; i < 3 && q.s === 'up'; i++) { try {
      const b = await slim(q.f), r = await call({ a: 'photo', id: q.id, name: q.f.name, type: b.type || q.f.type, data: demo ? '' : await read(b) });
      if (r.ok) q.s = 'ok'; else if (r.err === 'input') q.s = 'no'; else throw 0;
    } catch { if (i === 2) q.s = 'no'; else await new Promise(r => setTimeout(r, 2000*(i+1))); } }
  q.el.className = q.s; live--; show(); work(); };
$('file').onchange = e => { const fs = [...e.target.files].filter(f => f.type.startsWith('image/') || /\.(heic|heif)$/i.test(f.name)); e.target.value = '';
  if (!fs.length) return toast('사진 파일만 보낼 수 있습니다'); $('prog').hidden = false;
  fs.forEach(f => { const d = el('div'); d.style.backgroundImage = `url(${URL.createObjectURL(f)})`; $('th').append(d);
    Q.push({ f, s: 'wait', el: d, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8) }); });
  if (navigator.wakeLock && !wake) navigator.wakeLock.request('screen').then(w => wake = w).catch(() => {});
  show(); work(); work(); };
$('retry').onclick = () => { Q.forEach(q => { if (q.s === 'no') { q.s = 'wait'; q.el.className = ''; } }); show(); work(); work(); };
addEventListener('beforeunload', e => { if (Q.some(q => q.s === 'wait' || q.s === 'up')) e.preventDefault(); });
}
