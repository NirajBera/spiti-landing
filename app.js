/* Saanjh Residences — sample PPC landing page for Spiti Lifespace (demo). */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const crore = l => l >= 100 ? '₹' + (l / 100).toFixed(2).replace(/\.?0+$/, '') + ' Cr' : '₹' + Math.round(l) + ' L';
const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
let tT; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.toggle('on', false), 2600); };

/* ---------- statement: words turn dark as you scroll ---------- */
const st = $('#stText');
$$('span', st).forEach(l => { l.innerHTML = l.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' '); });
const stW = $$('.w', st);

/* ---------- feature cards swap the b/w photo ---------- */
const fcs = $$('#fcList .fc'), fimgs = $$('#fcImg img');
let fcI = 0;
function fc(i) { fcI = i; fcs.forEach((b, k) => b.classList.toggle('on', k === i)); fimgs.forEach((im, k) => im.classList.toggle('on', k === i)); }
fcs.forEach((b, i) => { b.onmouseenter = () => fc(i); b.onclick = () => openEnq('Get price sheet'); });
setInterval(() => { if (!$('#fcList:hover')) fc((fcI + 1) % fcs.length); }, 3200);

/* ---------- ad source (UTM) ---------- */
const qp = new URLSearchParams(location.search);
const SRC = { source: qp.get('utm_source') || (qp.get('gclid') ? 'google' : 'direct'), campaign: qp.get('utm_campaign') || '—' };

/* ---------- leads store ---------- */
const KEY = 'saanjh-leads-v1';
const now = Date.now();
const SEED = [
  { t: now - 36e5 * 26, name: 'Rohan Desai', phone: '98200 1xxxx', cfg: '2 BHK', src: 'Hero form', utm: 'google / goregaon-2bhk', sample: 1 },
  { t: now - 36e5 * 20, name: 'Meera Iyer', phone: '98670 4xxxx', cfg: '3 BHK', src: 'Site visit · Sat 11:30', utm: 'meta / saanjh-launch', sample: 1 },
  { t: now - 36e5 * 6, name: 'Imran Shaikh', phone: '99300 7xxxx', cfg: '2 BHK', src: 'Floor plan download', utm: 'google / goregaon-2bhk', sample: 1 },
  { t: now - 36e5 * 2, name: 'Kavita Joshi', phone: '97690 2xxxx', cfg: '1 BHK', src: 'Popup', utm: 'direct / —', sample: 1 }
];
let LEADS; try { LEADS = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!Array.isArray(LEADS)) LEADS = SEED.slice();
const saveLeads = () => localStorage.setItem(KEY, JSON.stringify(LEADS));

function validate(form) {
  let ok = true;
  $$('input[required]', form).forEach(i => {
    const bad = !i.value.trim() || (i.name === 'phone' && !/^[6-9]\d{9}$/.test(i.value.replace(/\D/g, '')));
    i.closest('.f').classList.toggle('err', bad); if (bad) ok = false;
  });
  if (!ok) toast('Please enter your name and a 10-digit mobile number');
  return ok;
}
function capture(form, extra = {}) {
  const d = Object.fromEntries(new FormData(form));
  const lead = { t: Date.now(), name: d.name.trim(), phone: d.phone.replace(/\D/g, ''), cfg: d.cfg || extra.cfg || '—', src: extra.src || form.dataset.src, utm: `${SRC.source} / ${SRC.campaign}`, fresh: 1 };
  LEADS.push(lead); saveLeads();
  form.reset();
  showDone(lead, extra.msg);
}
function showDone(l, msg) {
  const m = $('#modal');
  $('#dName').textContent = l.name.split(' ')[0];
  $('#mDone p').innerHTML = msg || `Our team will call you on <b>${l.phone.replace(/(\d{5})(\d{5})/, '$1 $2')}</b> within 10 minutes.`;
  m.classList.add('on', 'ok');
}

/* forms */
$('#heroForm').onsubmit = e => { e.preventDefault(); if (validate(e.target)) capture(e.target); };
$('#modalForm').onsubmit = e => { e.preventDefault(); if (validate(e.target)) capture(e.target, { src: $('#modalForm').dataset.ctx || 'Popup', cfg: $('#mCfg').value }); };
$('#visitForm').onsubmit = e => {
  e.preventDefault(); if (!validate(e.target)) return;
  const d = $('#days .on'), s = $('#slots .on');
  capture(e.target, { src: `Site visit · ${d.dataset.l} ${s.textContent}` + (e.target.pickup.checked ? ' · pick-up' : ''), cfg: CFG[cur].name, msg: `Your visit is booked for <b>${d.dataset.l}, ${s.textContent}</b>. We'll confirm on WhatsApp.` });
};
function openEnq(title, ctx, cfg) {
  const m = $('#modal'); m.classList.toggle('ok', false);
  $('#mKick').textContent = title;
  $('#mTitle').textContent = ctx === 'plan' ? 'Floor plans are shared on WhatsApp. Leave your number and we\'ll send them now.' : ctx === 'loan' ? 'Our loan desk compares offers from 3–4 banks and calls you back.' : 'Share your number, we\'ll send the full price sheet and floor plans on WhatsApp.';
  $('#modalForm').dataset.ctx = title; $('#mCfg').value = cfg || '';
  m.classList.add('on');
  setTimeout(() => $('#modalForm input[name=name]').focus(), 350);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-enq]'); if (!b) return;
  e.preventDefault(); openEnq(b.dataset.enq, b.dataset.ctx, b.dataset.cfg);
});
const closeModal = () => $('#modal').classList.toggle('on', false);
$('#mClose').onclick = closeModal; $('#dOk').onclick = closeModal;
$('#modal').onclick = e => { if (e.target.id === 'modal') closeModal(); };
$('#waBtn').onclick = e => { e.preventDefault(); toast('Opens WhatsApp chat with the sales team (demo)'); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- configurations + floor plans ---------- */
const CFG = [
  { name: '1 BHK', carpet: 430, price: 115, park: 'Optional', floors: '4th – 14th', units: 18,
    rooms: [[40, 40, 230, 190, 'Living', '11\'2" × 15\'6"'], [40, 230, 130, 130, 'Kitchen', '8\'0" × 9\'4"'], [170, 230, 100, 130, 'Bath', '5\'0" × 8\'0"'], [270, 40, 190, 190, 'Bedroom', '10\'6" × 12\'0"'], [270, 230, 190, 130, 'Deck', '10\'0" × 6\'0"']] },
  { name: '2 BHK', carpet: 680, price: 179, park: '1 covered', floors: '6th – 28th', units: 31,
    rooms: [[40, 40, 220, 200, 'Living + dining', '11\'6" × 19\'0"'], [40, 240, 120, 120, 'Kitchen', '8\'0" × 9\'0"'], [160, 240, 100, 120, 'Bath', '5\'0" × 8\'0"'], [260, 40, 200, 160, 'Master', '11\'0" × 13\'0"'], [260, 200, 120, 160, 'Bedroom 2', '10\'0" × 11\'0"'], [380, 200, 80, 90, 'Bath', ''], [380, 290, 80, 70, 'Deck', '']] },
  { name: '3 BHK', carpet: 960, price: 262, park: '2 covered', floors: '10th – 31st', units: 9,
    rooms: [[40, 40, 180, 180, 'Living', '12\'0" × 17\'6"'], [40, 220, 100, 140, 'Kitchen', '8\'4" × 10\'0"'], [140, 220, 80, 140, 'Dining', ''], [220, 40, 150, 170, 'Master', '11\'6" × 14\'0"'], [370, 40, 90, 170, 'Bed 2', '10\'×11\''], [220, 210, 120, 150, 'Bedroom 3', '10\'0" × 10\'6"'], [340, 210, 60, 80, 'Bath', ''], [400, 210, 60, 80, 'Bath', ''], [340, 290, 120, 70, 'Deck', '']] }
];
let cur = 1;
function planSVG(c) {
  const r = c.rooms;
  const inner = r.map(([x, y, w, h]) => `<path class="in draw" d="M${x} ${y}h${w}v${h}h${-w}Z"/>`).join('');
  const doors = r.filter(q => q[2] > 90 && q[3] > 90).map(([x, y, w, h]) => `<path class="dr fade" d="M${x + 12} ${y + h} a26 26 0 0 1 26 -26 M${x + 12} ${y + h} v-26"/>`).join('');
  const labels = r.map(([x, y, w, h, nm, sz]) => `<text class="fade" x="${x + w / 2}" y="${y + h / 2 - (sz ? 2 : -3)}" text-anchor="middle">${nm}</text>${sz ? `<text class="s fade" x="${x + w / 2}" y="${y + h / 2 + 11}" text-anchor="middle">${sz}</text>` : ''}`).join('');
  return `<svg viewBox="20 20 460 360" preserveAspectRatio="xMidYMid meet">${inner}<path class="wall draw" d="M40 40h420v320H40Z"/>${doors}${labels}
    <text class="s fade" x="40" y="376">N ↑ · indicative layout, not to scale</text></svg>`;
}
function drawPlan() {
  const c = CFG[cur];
  $('#planSvg').innerHTML = planSVG(c);
  $$('#planSvg .draw').forEach((p, i) => { p.style.setProperty('--l', Math.ceil(p.getTotalLength())); p.style.animationDelay = (i * .06) + 's'; });
  $('#planInfo').innerHTML = `<div class="swap"><h3>${c.name}</h3><div class="pr">${crore(c.price)} <small>onwards · all inclusive*</small></div>
    <div class="spec"><div><span>Carpet area</span>${c.carpet} sq ft</div><div><span>Floors</span>${c.floors}</div><div><span>Car parking</span>${c.park}</div><div><span>Homes left in this release</span>${c.units}</div></div>
    <div class="plan-btns"><button class="btn" data-enq="Download ${c.name} floor plan" data-ctx="plan" data-cfg="${c.name}"><svg><use href="#i-lock"/></svg>Floor plan PDF</button><button class="btn ghost" data-enq="${c.name} price breakup" data-cfg="${c.name}">Price breakup</button></div></div>`;
  const b = $$('#cfgTabs button')[cur], ink = $('#tabInk');
  ink.style.left = b.offsetLeft + 'px'; ink.style.width = b.offsetWidth + 'px';
}
$('#cfgTabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; cur = +b.dataset.i; $$('#cfgTabs button').forEach(x => x.classList.toggle('on', x === b)); drawPlan(); };

/* ---------- location map ---------- */
const PLACES = {
  travel: [['Bangur Nagar Metro (Line 2A)', '4 min', 205, 170], ['Link Road', '3 min', 160, 300], ['Goregaon railway station', '8 min', 340, 210], ['Western Express Highway', '10 min', 420, 260], ['Mumbai Airport T2', '25 min', 430, 450]],
  work: [['Mindspace, Malad West', '12 min', 170, 70], ['NESCO IT Park, Goregaon East', '15 min', 445, 190], ['Andheri West', '20 min', 210, 455], ['BKC', '40 min', 470, 470]],
  life: [['Infinity Mall, Malad', '8 min', 120, 110], ['Inorbit Mall, Malad', '10 min', 125, 60], ['Oberoi Mall', '15 min', 445, 120], ['Kokilaben Hospital', '18 min', 140, 440], ['Schools within 2 km', '6 min', 300, 330]]
};
const HOME = [255, 250];
let grp = 'travel';
function drawMap() {
  const P = PLACES[grp];
  $('#map').innerHTML = `<svg viewBox="0 0 500 500">
    <path class="road" d="M150 0 C 150 160 160 320 150 500"/><text class="lbl" x="122" y="24" transform="rotate(-90 122 24)" text-anchor="end">LINK ROAD</text>
    <path class="road" d="M280 0 C 270 150 290 330 275 500"/><text class="lbl" x="268" y="20" text-anchor="end">S.V. ROAD</text>
    <path class="road big" d="M420 0 C 415 170 430 330 425 500"/><text class="lbl" x="412" y="20" text-anchor="end">W.E. HIGHWAY</text>
    <path class="road" d="M0 250 C 150 240 330 262 500 245"/><text class="lbl" x="10" y="238">GOREGAON – MULUND LINK RD</text>
    <path class="rail" d="M340 0 L340 500"/><text class="lbl" x="346" y="490">WESTERN RAILWAY</text>
    <path class="metro" d="M160 0 C 162 160 168 320 160 500"/>
    <path class="line" id="mLine" d=""/>
    <g class="home"><circle class="p" cx="${HOME[0]}" cy="${HOME[1]}" r="14"/><circle cx="${HOME[0]}" cy="${HOME[1]}" r="7" fill="#141414"/><text class="lbl" x="${HOME[0] + 12}" y="${HOME[1] - 12}" style="fill:#141414;font-size:10px">SAANJH</text></g>
    ${P.map(([nm, t, x, y], i) => `<g class="pin" data-i="${i}"><circle cx="${x}" cy="${y}" r="5"/><text x="${x + (x > 380 ? -9 : 9)}" y="${y + 4}" text-anchor="${x > 380 ? 'end' : 'start'}">${nm.split(',')[0]}</text></g>`).join('')}
  </svg>`;
  $('#locList').innerHTML = P.map(([nm, t], i) => `<li data-i="${i}" style="animation-delay:${i * 60}ms">${nm}<b>${t}</b></li>`).join('');
  $$('#locList li').forEach(li => { li.onmouseenter = () => hi(+li.dataset.i); li.onmouseleave = () => hi(-1); });
  $$('#map .pin').forEach(g => { g.onmouseenter = () => hi(+g.dataset.i); g.onmouseleave = () => hi(-1); });
}
function hi(i) {
  $$('#map .pin').forEach(g => g.classList.toggle('on', +g.dataset.i === i));
  $$('#locList li').forEach(li => li.classList.toggle('act', +li.dataset.i === i));
  const l = $('#mLine'); if (!l) return;
  if (i < 0) { l.setAttribute('d', ''); return; }
  const [, , x, y] = PLACES[grp][i];
  l.setAttribute('d', `M${HOME[0]} ${HOME[1]} Q ${(HOME[0] + x) / 2 + 30} ${(HOME[1] + y) / 2 - 30} ${x} ${y}`);
}
$('#locTabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; grp = b.dataset.g; $$('#locTabs button').forEach(x => x.classList.toggle('on', x === b)); drawMap(); };
let autoI = 0, autoT;
function autoMap() { clearInterval(autoT); autoT = setInterval(() => { if ($('#map:hover') || $('#locList:hover')) return; hi(autoI % PLACES[grp].length); autoI++; }, 1800); }

/* ---------- EMI ---------- */
function emi() {
  const price = +$('#rPrice').value, down = +$('#rDown').value, rate = +$('#rRate').value, yrs = +$('#rYrs').value;
  const P = price * 1e5 * (1 - down / 100), r = rate / 1200, nM = yrs * 12;
  const E = P * r * Math.pow(1 + r, nM) / (Math.pow(1 + r, nM) - 1), tot = E * nM, int = tot - P;
  $('#vPrice').textContent = crore(price); $('#vDown').textContent = down + '% · ' + crore(price * down / 100); $('#vRate').textContent = rate.toFixed(2) + '%'; $('#vYrs').textContent = yrs + ' years';
  $('#emiOut').textContent = inr(E);
  $('#oP').textContent = crore(P / 1e5); $('#oI').textContent = crore(int / 1e5);
  $('#dArc').setAttribute('stroke-dasharray', `${(P / tot * 100).toFixed(1)} 100`);
  $$('.sl input').forEach(i => i.style.setProperty('--p', ((i.value - i.min) / (i.max - i.min) * 100) + '%'));
}
$$('.sl input').forEach(i => i.oninput = emi);

/* ---------- site visit ---------- */
const DN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
$('#days').innerHTML = Array.from({ length: 7 }, (_, i) => { const d = new Date(Date.now() + 864e5 * (i + 1)); return `<button type="button" class="${i === 1 ? 'on' : ''}" data-l="${DN[d.getDay()]} ${d.getDate()} ${MN[d.getMonth()]}">${DN[d.getDay()]}<b>${d.getDate()}</b></button>`; }).join('');
$('#slots').innerHTML = ['10:00 am', '11:30 am', '1:00 pm', '3:00 pm', '4:30 pm', '6:00 pm'].map((s, i) => `<button type="button" class="${i === 1 ? 'on' : ''}">${s}</button>`).join('');
['#days', '#slots'].forEach(id => $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; $$(id + ' button').forEach(x => x.classList.toggle('on', x === b)); });

/* ---------- amenities drag ---------- */
const strip = $('#amenStrip'); let sx, sl, dn = false;
strip.onpointerdown = e => { if (e.pointerType !== 'mouse') return; dn = true; sx = e.clientX; sl = strip.scrollLeft; strip.classList.add('drag'); };
addEventListener('pointermove', e => { if (dn) strip.scrollLeft = sl - (e.clientX - sx); });
addEventListener('pointerup', () => { dn = false; strip.classList.toggle('drag', false); });

/* ---------- leads dashboard ---------- */
function renderLeads() {
  const day = 864e5, today = LEADS.filter(l => Date.now() - l.t < day).length;
  const g = LEADS.filter(l => /google|meta/.test(l.utm)).length, v = LEADS.filter(l => /Site visit/.test(l.src)).length;
  $('#ldK').innerHTML = `<div><b>${LEADS.length}</b><span>leads in total</span></div><div><b>${today}</b><span>in the last 24 hours</span></div><div><b>${g}</b><span>from Google / Meta ads</span></div><div><b>${v}</b><span>site visits booked</span></div>`;
  $('#ldBody').innerHTML = LEADS.slice().reverse().map(l => `<tr class="${l.fresh ? 'new' : ''}"><td>${new Date(l.t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</td><td>${l.name}${l.sample ? ' <span class="muted">(sample)</span>' : ''}</td><td>${l.phone}</td><td>${l.cfg}</td><td>${l.src}</td><td><span class="tag ${/google/.test(l.utm) ? 'g' : ''}">${l.utm}</span></td></tr>`).join('');
  LEADS.forEach(l => delete l.fresh); saveLeads();
}
$('#csvBtn').onclick = () => {
  const rows = [['Time', 'Name', 'Mobile', 'Interest', 'Form', 'Ad source']].concat(LEADS.map(l => [new Date(l.t).toISOString(), l.name, l.phone, l.cfg, l.src, l.utm]));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' }));
  a.download = 'saanjh-leads.csv'; a.click();
};
function hashView() { const on = location.hash === '#leads'; if (on) renderLeads(); $('#leads').classList.toggle('on', on); document.body.style.overflow = on ? 'hidden' : ''; }
addEventListener('hashchange', hashView);

/* ---------- motion ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  $$('[data-n]', e.target).forEach(count);
  if (e.target.id === 'plans' && !e.target.dataset.d) { e.target.dataset.d = 1; drawPlan(); }
  if (e.target.id === 'location' && !e.target.dataset.d) { e.target.dataset.d = 1; autoMap(); }
  io.unobserve(e.target);
}), { threshold: .14 });
$$('.rv,.panel,.facts,#plans,#location').forEach(el => io.observe(el));
function count(el) {
  const end = +el.dataset.n, dec = +el.dataset.d || 0, t0 = performance.now();
  const st = t => { const k = Math.min(1, (t - t0) / 1300), v = end * (1 - Math.pow(1 - k, 3)); el.textContent = dec ? v.toFixed(dec) : Math.round(v); if (k < 1) requestAnimationFrame(st); };
  requestAnimationFrame(st);
}
const hd = $('#hd'), mbar = $('.mbar'), tl = $$('.ttl>span>span');
function onScroll() {
  const y = scrollY, h = innerHeight;
  hd.classList.toggle('solid', y > 60);
  mbar.classList.toggle('on', y > h * .5);
  if (y < h) tl.forEach((s, i) => s.style.translate = `${(i ? 1 : -1) * y * .12}px 0`);
  const r = st.getBoundingClientRect(), k = Math.min(1, Math.max(0, (h * .85 - r.top) / (r.height + h * .35)));
  stW.forEach((w, i) => w.classList.toggle('on', i < k * stW.length));
}
addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
addEventListener('resize', () => { if ($('#planSvg').innerHTML) drawPlan(); });

drawMap(); emi(); onScroll(); hashView();
if (SRC.source !== 'direct') toast(`Ad source detected: ${SRC.source} / ${SRC.campaign}`);
})();
