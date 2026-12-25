/* MODULE — GLAM STUDIO (Diva Kam): 1 makeup on a face close-up, 2 dress up, 3 a runway fashion show.
   Content: data/glam.json. Art: assets/glam/ (face, makeup items), assets/cam/diva_walk1-3/hip/kiss/twirl.png
   (dress color, pattern and crown are layered on by PG.char), assets/scenes/runway.jpg.
   Makeup is drawn on a canvas over the face and kept in the store, so it shows again in the fashion photo. */
(function () {
  const { $, $$, wait, pick } = PG.ui;
  const A = PG.audio;
  const G = PG.content.map('glam');
  let alive = true, music = null;
  const L = k => (G.lines || {})[k] || '';
  const say = (k, opts) => A.say(L(k), { id: 'glam_' + k, ...opts });
  const look = () => { const s = PG.store.get(); s.glam = s.glam || { lip: null, blush: null, shadow: null, glitter: [], gems: [], glasses: false, paint: null }; return s.glam; };
  const glassStyle = () => { const [x, y, w] = (G.face || {}).glasses || [27, 47.5, 46]; return `left:${x}%;top:${y}%;width:${w}%`; };
  const itemArt = (k, e) => k ? `<img src="assets/glam/${k}.png" alt="" draggable="false" onerror="this.replaceWith(document.createTextNode('${e}'))">` : e;

  PG.modules.glam = {
    render(root) { alive = true; menu(root); },
    leave() { alive = false; stopMusic(); }
  };
  function stopMusic() { if (music) { music.pause(); music.src = ''; music = null; } }

  function menu(root) {
    stopMusic();
    root.setAttribute('style', PG.sceneBg('runway') || PG.sceneBg('stage'));
    root.classList.add('scene-glam');
    root.innerHTML = `<div class="sub-menu">
      <div class="sub-hero">${PG.char('hip', { cls: 'cam-lg bob' })}</div>
      <div class="sub-grid glam-steps six">
        <button class="sub-btn" data-a="makeup" style="--c:var(--pink)" aria-label="Makeup"><span>${itemArt('lipstick', '💄')}</span><small>1 · Makeup</small></button>
        <button class="sub-btn" data-a="dress" style="--c:var(--lav)" aria-label="Dress up"><span>👗</span><small>2 · Dress Up</small></button>
        <button class="sub-btn" data-a="show" style="--c:var(--butter)" aria-label="Fashion show"><span>🌟</span><small>3 · Fashion Show</small></button>
        <button class="sub-btn" data-a="nails" style="--c:var(--peach)" aria-label="Nail salon"><span>${itemArt('polish', '💅')}</span><small>Nail Salon</small></button>
        <button class="sub-btn" data-a="photo" style="--c:var(--mint)" aria-label="Photo shoot"><span>📸</span><small>Photo Shoot</small></button>
      </div></div>`;
    $$('.sub-btn', root).forEach(b => b.onclick = () => { A.sparkle(); PG.burst(b); ({ makeup, dress, show: pickShow, nails, photo: shoot })[b.dataset.a](root); });
    PG.app.instruct(L('welcome'), 'glam_welcome');
  }
  const nextBtn = (root, label, icon, go) => {
    const b = document.createElement('button'); b.className = 'glam-next pop-in'; b.innerHTML = `<span>${icon}</span><b>${label}</b>`;
    b.onclick = () => { A.sparkle(); PG.burst(b); go(); }; $('.glam', root).appendChild(b);
  };

  /* ================= 1. MAKEUP ================= */
  function faceSVG() { return `<img class="glam-face-img" src="${(G.face || {}).img}" alt="Diva Kam" draggable="false">`; }
  function drawLook(cv, g) {
    const c = cv.getContext('2d'), W = cv.width, H = cv.height, F = G.face || {};
    const P = (x, y) => [x / 100 * W, y / 100 * H];
    c.clearRect(0, 0, W, H);
    if (g.paint) { const im = drawLook._paint; if (im && im._src === g.paint) c.drawImage(im, 0, 0, W, H); }
    if (g.shadow) (F.lids || []).forEach(([x, y, w, h]) => {
      const [cx, cy] = P(x + w / 2, y + h / 2), rx = w / 100 * W / 2, ry = h / 100 * H / 2 * 1.4;
      const gr = c.createRadialGradient(cx, cy + ry * .4, 1, cx, cy + ry * .4, rx * 1.1); gr.addColorStop(0, g.shadow + 'cc'); gr.addColorStop(1, g.shadow + '00');
      c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = gr; c.beginPath(); c.ellipse(cx, cy, rx * 1.05, ry, 0, Math.PI, 0); c.fill(); c.restore();
    });
    if (g.blush) (F.cheeks || []).forEach(([x, y, r]) => {
      const [cx, cy] = P(x, y), R = r / 100 * W, gr = c.createRadialGradient(cx, cy, 0, cx, cy, R);
      gr.addColorStop(0, g.blush + 'aa'); gr.addColorStop(1, g.blush + '00'); c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
    });
    if (g.lashes) (F.lids || []).forEach(([x, y, w, h], side) => {   // little curly lashes along the top of each eye
      const [x0, y0] = P(x, y + h), ww = w / 100 * W; c.save(); c.strokeStyle = g.lashes; c.lineWidth = W * 0.0075; c.lineCap = 'round';
      for (let i = 0; i < 5; i++) { const t = (i + 0.5) / 5, px = x0 + ww * t, py = y0 - Math.sin(t * Math.PI) * ww * 0.16, dir = side ? 1 : -1, lean = (t - 0.5) * 0.9 + dir * 0.35;
        c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(px + lean * ww * 0.08, py - ww * 0.12, px + lean * ww * 0.16, py - ww * 0.15); c.stroke(); }
      c.restore();
    });
    if (g.lip && F.lips && F.smile) {   // open-smile face: color the lips around the smile, not the teeth
      const [x, y, w, h] = F.lips, [lx, ly] = P(x, y + h * .25), [rx2, ry2] = P(x + w, y), [cx, top] = P(x + w / 2, y - h * .08), [, bot] = P(x + w / 2, y + h * 1.15);
      c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .8; c.strokeStyle = g.lip; c.lineCap = c.lineJoin = 'round';
      c.lineWidth = W * 0.016; c.beginPath(); c.moveTo(lx, ly); c.quadraticCurveTo(cx, top - W * .004, rx2, ry2); c.stroke();
      c.lineWidth = W * 0.024; c.beginPath(); c.moveTo(rx2, ry2); c.quadraticCurveTo(cx, bot + W * .012, lx, ly); c.stroke(); c.restore();
      if (g.gloss) { c.save(); c.globalAlpha = .7; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(cx + W * .02, bot - W * .004, W * .014, W * .005, 0, 0, 7); c.fill(); c.restore(); }
    }
    if (g.lip && F.lips && !F.smile) {
      const [x, y, w, h] = F.lips, [cx, cy] = P(x + w / 2, y + h / 2), rx = w / 100 * W / 2, ry = h / 100 * H / 2;
      c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .85; c.fillStyle = g.lip;
      c.beginPath(); c.moveTo(cx - rx, cy); c.quadraticCurveTo(cx - rx * .5, cy - ry * 1.1, cx, cy - ry * .55); c.quadraticCurveTo(cx + rx * .5, cy - ry * 1.1, cx + rx, cy); c.quadraticCurveTo(cx, cy + ry * 1.6, cx - rx, cy); c.fill(); c.restore();
      c.save(); c.globalAlpha = g.gloss ? .8 : .45; c.fillStyle = '#fff'; c.beginPath(); c.ellipse(cx + rx * .15, cy + ry * .35, rx * (g.gloss ? .34 : .25), ry * .22, 0, 0, 7); c.fill(); c.restore();
      if (g.gloss) [[-.45, .1], [.05, -.25], [.5, .2]].forEach(([dx, dy]) => { c.save(); c.fillStyle = '#FFF8D6'; c.globalAlpha = .9; c.beginPath(); c.arc(cx + rx * dx, cy + ry * dy, W * .004, 0, 7); c.fill(); c.restore(); });
    }
    (g.glitter || []).forEach(([x, y, s]) => { const [px, py] = P(x, y), r = s / 100 * W; c.save(); c.fillStyle = '#FFF4C2'; c.shadowColor = '#FFE08A'; c.shadowBlur = r * 2; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, rr = i % 2 ? r * .35 : r; c.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } c.fill(); c.restore(); });
  }
  function makeup(root) {
    const g = look(), tools = G.tools || [];
    root.setAttribute('style', PG.sceneBg('runway') || '');
    root.innerHTML = `<div class="activity glam">
      <div class="glam-mirror"><div class="glam-face">${faceSVG()}<canvas class="glam-cv" width="720" height="720"></canvas><div class="glam-gems"></div>
        <img class="glam-glasses" src="assets/glam/glasses.png" alt="" draggable="false" style="${glassStyle()}" ${g.glasses ? '' : 'hidden'} onerror="this.remove()"></div></div>
      <div class="glam-colors"></div>
      <div class="glam-tools">${tools.map(t => `<button class="glam-tool" data-k="${t.k}" aria-label="${t.name}">${itemArt(t.item, t.e)}<small>${t.name}</small></button>`).join('')}</div>
    </div>`;
    const cv = $('.glam-cv', root), face = $('.glam-face', root), colors = $('.glam-colors', root);
    let tool = null, color = null, painting = false, paintCv = null;
    const redraw = () => drawLook(cv, g);
    const loadPaint = () => { if (!g.paint) return redraw(); const im = new Image(); im.onload = () => { drawLook._paint = im; redraw(); }; im._src = g.paint; im.src = g.paint; };
    const gems = () => { $('.glam-gems', root).innerHTML = (g.gems || []).map(([x, y, e]) => `<span class="glam-gem" style="left:${x}%;top:${y}%">${e === 'gem' ? itemArt('gem', '💜') : e}</span>`).join(''); };
    loadPaint(); gems();
    const save = () => PG.store.save();
    const sparkleAt = (x, y) => { const s = document.createElement('span'); s.className = 'burst'; s.textContent = '✦'; s.style.left = x + 'px'; s.style.top = y + 'px'; document.body.appendChild(s); setTimeout(() => s.remove(), 900); };
    function pickTool(t, btn) {
      tool = t; $$('.glam-tool', root).forEach(b => b.classList.toggle('on', b === btn));
      colors.innerHTML = (t.colors || []).map(([n, c]) => `<button class="glam-swatch" data-c="${c}" style="--c:${c}" aria-label="${n}"></button>`).join('');
      color = t.colors ? t.colors[0][1] : null;
      $$('.glam-swatch', colors).forEach((s, i) => { s.classList.toggle('on', i === 0); s.onclick = () => { A.pop && A.pop(); color = s.dataset.c; $$('.glam-swatch', colors).forEach(x => x.classList.toggle('on', x === s)); apply(true); A.say(t.colors[i][0] + '!'); }; if (t.k === 'stamp') { s.textContent = s.dataset.c; s.style.setProperty('--c', '#fff'); } });
      A.say(t.say, { id: 'glam_tool_' + t.k });
      apply(false);
    }
    function apply(fromSwatch) {
      if (!tool) return;
      const k = tool.k;
      if (k === 'gloss' && !fromSwatch) { g.gloss = !g.gloss; if (!g.lip) g.lip = ((tools.find(t => t.k === 'lip') || {}).colors || [['', '#C95C74']])[0][1]; A.sparkle(); PG.burst(face, 10, ['✨', '💋', '✦']); }
      else if (k === 'lip' || k === 'blush' || k === 'shadow' || k === 'lashes') { g[k] = color; A.chime(); PG.burst(face, 8); }
      else if (k === 'glasses' && !fromSwatch) { g.glasses = !g.glasses; const gl = $('.glam-glasses', root); if (gl) gl.hidden = !g.glasses; A.sparkle(); }
      else if (k === 'mirror' && !fromSwatch) { A.sparkle(); PG.burst(face, 18); face.classList.remove('admire'); void face.offsetWidth; face.classList.add('admire'); }
      else if (k === 'wash' && !fromSwatch) { Object.assign(g, { lip: null, blush: null, shadow: null, lashes: null, gloss: false, glitter: [], gems: [], glasses: false, paint: null }); drawLook._paint = null; const gl = $('.glam-glasses', root); if (gl) gl.hidden = true; gems(); A.whoosh(); for (let i = 0; i < 12; i++) setTimeout(() => PG.burst(face, 3, ['🫧']), i * 60); }
      else if (k === 'surprise' && !fromSwatch) {
        const T = n => (tools.find(t => t.k === n) || {}).colors || [['', null]];
        g.lip = pick(T('lip'))[1]; g.blush = pick(T('blush'))[1]; g.shadow = pick(T('shadow'))[1]; g.lashes = pick(T('lashes'))[1]; g.gloss = Math.random() < .5;
        g.glitter = Array.from({ length: 6 }, () => [30 + Math.random() * 40, 42 + Math.random() * 25, 1.2 + Math.random()]);
        g.glasses = false; const gl = $('.glam-glasses', root); if (gl) gl.hidden = true; A.chime(); PG.burst(face, 22);
      }
      redraw(); save();
    }
    $$('.glam-tool', root).forEach(b => b.onclick = () => { A.pop && A.pop(); pickTool(tools.find(t => t.k === b.dataset.k), b); });
    // tapping / drawing on the face
    const pt = e => { const r = face.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100]; };
    face.onpointerdown = e => {
      if (!tool) { A.say(L('makeup'), { id: 'glam_makeup' }); $$('.glam-tool', root).slice(0, 3).forEach(b => { b.classList.add('glow-hint'); setTimeout(() => b.classList.remove('glow-hint'), 2500); }); return; }
      const [x, y] = pt(e);
      if (tool.k === 'glitter') { g.glitter.push([x, y, 1.4 + Math.random() * 1.2]); sparkleAt(e.clientX, e.clientY); A.chime(); redraw(); save(); }
      else if (tool.k === 'gem') { g.gems.push([x, y, pick(['gem', 'gem', '⭐', '💖'])]); gems(); A.pop && A.pop(); save(); }
      else if (tool.k === 'paint') {
        face.setPointerCapture(e.pointerId); painting = true;
        paintCv = document.createElement('canvas'); paintCv.width = cv.width; paintCv.height = cv.height;
        if (drawLook._paint) paintCv.getContext('2d').drawImage(drawLook._paint, 0, 0, cv.width, cv.height);
        const c = paintCv.getContext('2d'); c.lineCap = c.lineJoin = 'round'; c.lineWidth = cv.width * 0.022; c.strokeStyle = color; c.globalAlpha = .8;
        c.beginPath(); c.moveTo(x / 100 * cv.width, y / 100 * cv.height); paintCv._c = c;
      } else if (tool.k === 'stamp') { g.gems.push([x, y, color]); gems(); A.chime(); PG.burst(face, 4); save(); }
      else apply(false);
    };
    face.onpointermove = e => {
      if (!painting || !paintCv) return;
      const [x, y] = pt(e), c = paintCv._c; c.lineTo(x / 100 * cv.width, y / 100 * cv.height); c.stroke(); c.beginPath(); c.moveTo(x / 100 * cv.width, y / 100 * cv.height);
      drawLook._paint = paintCv; g.paint = '__live'; paintCv._src = '__live'; redraw();
    };
    face.onpointerup = face.onpointercancel = () => {
      if (!painting) return; painting = false;
      g.paint = paintCv.toDataURL('image/png'); const im = new Image(); im._src = g.paint; im.onload = () => { drawLook._paint = im; redraw(); }; im.src = g.paint; save();
    };
    PG.app.instruct(L('makeup'), 'glam_makeup');
    nextBtn(root, 'Dress Up', '👗', () => dress(root));
  }

  /* ================= 2. DRESS UP ================= */
  function dress(root) {
    const o = PG.store.get().outfit;
    const DRESS = Object.keys(PG.DRESS_HEX || {}), SW = { lavender: '#C9B6F2', ...(PG.DRESS_HEX || {}) };
    root.setAttribute('style', PG.sceneBg('runway') || '');
    root.innerHTML = `<div class="activity glam glam-dress">
      <div class="glam-model">${PG.char('hip', { cls: 'cam-lg' })}</div>
      <div class="glam-row" data-r="dress">${DRESS.map(d => `<button class="glam-swatch big" data-v="${d}" style="--c:${SW[d] || '#C9B6F2'}" aria-label="${d} dress"></button>`).join('')}</div>
      <div class="glam-row" data-r="pattern">${(PG.PATTERNS || []).map(p => `<button class="glam-pat pat-${p}" data-v="${p}" aria-label="${p}">${p === 'none' ? '⚪' : ''}</button>`).join('')}</div>
      <div class="glam-row" data-r="crown">${(PG.CROWNS || []).map(k => { const c = (PG.CROWN_DATA || []).find(x => x.k === k) || {}; return `<button class="glam-crown" data-v="${k}" aria-label="${k}">${PG.CROWN_ART[k] ? `<img src="assets/crowns/${k}.png" alt="" onerror="this.replaceWith(document.createTextNode('👒'))">` : (c.icon || '👒')}</button>`; }).join('')}</div>
    </div>`;
    $('.glam', root).insertAdjacentHTML('beforeend', `<div class="glam-row" data-r="wings">${['none', ...PG.WINGS].map(k => `<button class="wing-btn" data-v="${k}" aria-label="${k} wings">${k === 'none' ? '🚫' : PG.wingSVG(k)}</button>`).join('')}${['none', ...PG.TRAILS].map(k => `<button class="wing-btn" data-tr="${k}" aria-label="${k} sparkles">${k === 'none' ? '⭕' : PG.trailIcon(k)}</button>`).join('')}</div>`);
    const sel = () => { $$('.glam-row', root).forEach(r => $$('button[data-v]', r).forEach(b => b.classList.toggle('on', o[r.dataset.r] === b.dataset.v || (!o[r.dataset.r] && b.dataset.v === 'none')))); };
    const refresh = () => { const m = $('.glam-model', root); m.innerHTML = ''; PG.spr.trick(m, { cls: 'cam-lg' }); sel(); PG.store.save(); };
    $$('[data-tr]', root).forEach(b => b.onclick = () => { o.trail = b.dataset.tr; A.sparkle(); refresh(); });
    $$('.glam-row button[data-v]', root).forEach(b => b.onclick = () => {
      const r = b.closest('.glam-row').dataset.r; o[r] = b.dataset.v; A.sparkle(); PG.burst(b, 6); refresh();
      const c = r === 'crown' ? ((PG.CROWN_DATA || []).find(x => x.k === b.dataset.v) || {}).say : r === 'pattern' ? ((PG.PATTERN_DATA || []).find(x => x.k === b.dataset.v) || {}).say : r === 'wings' ? '' : `A ${b.dataset.v} dress!`;
      if (c) A.say(c);
    });
    sel();
    PG.app.instruct(L('dress'), 'glam_dress');
    nextBtn(root, 'Fashion Show!', '🌟', () => pickShow(root));
  }

  /* ================= 3. FASHION SHOW ================= */
  const RUNWAYS = [['runway', '🌟', 'The star runway!'], ['stage', '🎤', 'The starlight stage!'], ['beach', '🏖️', 'A beach show!'], ['garden', '🌷', 'A garden show!'], ['winter', '❄️', 'A snowy show!'], ['space', '🚀', 'A show in outer space!'], ['sea', '🐠', 'A show under the sea!']];
  const SONGS = [['freeze_dance_party', '🧊', 'Party music!'], ['jump_jump_jamboree', '🦘', 'Jumping music!'], ['wake_up_wiggle', '🌞', 'Happy music!'], ['royal_parade_march', '🥁', 'Marching music!'], ['cloud_cool_down', '☁️', 'Soft music!']];
  const POSES = [['hip', '💁🏾'], ['peace', '✌🏾'], ['kiss', '😘'], ['shades', '😎'], ['point', '☝🏾'], ['jump', '🤸🏾'], ['twirl', '💃🏾'], ['sit', '🧘🏾'], ['clap2', '👏🏾'], ['singing', '🎤'], ['dance_l', '🕺🏾'], ['idle_wave', '👋🏾']];
  function pickShow(root) {
    const s = look(); s.runway = s.runway || 'runway'; s.song = s.song || SONGS[0][0]; s.poses = s.poses || ['hip', 'kiss', 'twirl'];
    root.innerHTML = `<div class="activity glam glam-pick"><div class="glam-model">${PG.char('hip', { cls: 'cam-lg' })}</div><b>Runway</b><div class="glam-row" data-k="runway">${RUNWAYS.map(r => `<button data-v="${r[0]}" style="${PG.sceneBg(r[0])}" aria-label="${r[2]}">${r[1]}</button>`).join('')}</div><b>Music</b><div class="glam-row" data-k="song">${SONGS.map(r => `<button data-v="${r[0]}" aria-label="${r[2]}">${r[1]}</button>`).join('')}</div><b>Pick 3 poses</b><div class="glam-row" data-k="poses">${POSES.map(r => `<button data-v="${r[0]}" aria-label="${r[0]}">${r[1]}</button>`).join('')}</div></div>`;
    const m = $('.glam-model', root), sel = () => { root.setAttribute('style', PG.sceneBg(s.runway)); $$('.glam-row button', root).forEach(b => { const k = b.closest('.glam-row').dataset.k; b.classList.toggle('on', k === 'poses' ? s.poses.includes(b.dataset.v) : s[k] === b.dataset.v); }); PG.store.save(); };
    $$('.glam-row button', root).forEach(b => b.onclick = () => { const k = b.closest('.glam-row').dataset.k, v = b.dataset.v; A.sparkle(); if (k === 'poses') { s.poses = s.poses.includes(v) ? s.poses.filter(x => x !== v) : [...s.poses, v].slice(-3); m.innerHTML = PG.char(v, { cls: 'cam-lg pop-in' }); } else { s[k] = v; A.say((k === 'song' ? SONGS : RUNWAYS).find(x => x[0] === v)[2]); if (k === 'song') { stopMusic(); music = new Audio(`assets/workout/${v}.mp3`); music.volume = .3; music.play().catch(() => {}); } } sel(); });
    sel(); PG.app.instruct('Pick a runway, a song, and three poses. Then tap Start the show!', 'glam_pick'); nextBtn(root, 'Start!', '🌟', () => { stopMusic(); if (!s.poses.length) s.poses = ['hip', 'kiss', 'twirl']; show(root); });
  }
  async function show(root) {
    const pickd = look(); root.setAttribute('style', PG.sceneBg(pickd.runway || 'runway') || PG.sceneBg('stage'));
    const frames = ['walk1', 'walk2', 'walk3', 'walk2'], MY = pickd.poses || ['hip', 'kiss', 'twirl'];
    root.innerHTML = `<div class="runway">
      <div class="rw-model">${[...new Set(['walk1', 'walk2', 'walk3', 'shades', 'clap1', 'clap2', ...MY])].map(p => `<div class="rw-f" data-p="${p}">${PG.char(p, { cls: 'cam-lg' })}</div>`).join('')}</div>
      <div class="rw-flash"></div><div class="rw-say"></div></div>`;
    const model = $('.rw-model', root), flash = $('.rw-flash', root), cap = $('.rw-say', root);
    const showF = p => $$('.rw-f', root).forEach(f => f.classList.toggle('on', f.dataset.p === p));
    const line = async k => { cap.textContent = L(k); cap.classList.remove('pop'); void cap.offsetWidth; cap.classList.add('pop'); await say(k); };
    const flashes = n => { for (let i = 0; i < n; i++) setTimeout(() => { flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go'); A.pop && A.pop(); }, i * 260); };
    showF('walk2'); model.style.setProperty('--t', 0);
    music = new Audio(`assets/workout/${pickd.song || 'freeze_dance_party'}.mp3`); music.loop = true;
    music.volume = Math.min(1, Math.max(.15, PG.store.get().settings.musicVolume)) * .55; music.play().catch(() => {});
    await line('intro'); if (!alive) return;
    // walk from the back of the runway to the front: small and high -> big and low
    line('walk');
    const T = 6500, t0 = performance.now(); let fi = 0, lastF = 0;
    await new Promise(res => {
      const step = n => {
        if (!alive) return res();
        const t = Math.min(1, (n - t0) / T); model.style.setProperty('--t', t);
        if (n - lastF > 220) { lastF = n; showF(frames[fi++ % frames.length]); }
        if (t < 1) requestAnimationFrame(step); else res();
      };
      requestAnimationFrame(step);
    });
    if (!alive) return;
    for (const [p, k] of MY.map(p => [p, ['kiss', 'twirl'].includes(p) ? p : 'hip'])) {
      showF(p); if (p === 'twirl') model.classList.add('spin'); flashes(4); PG.burst(model, 12);
      await line(k); await wait(900); if (!alive) return;
    }
    model.classList.remove('spin'); (async () => { for (let i = 0; i < 8 && alive; i++) { showF(i % 2 ? 'clap2' : 'clap1'); await wait(180); } showF('shades'); })();
    for (let i = 0; i < 6; i++) setTimeout(() => A.clap ? A.clap() : A.chime(), i * 180);
    PG.burst(model, 30, ['🎉', '✨', '💖', '⭐']); flashes(6);
    await line('cheer'); await wait(600); if (!alive) return;
    // fashion photo: face with makeup + the outfit
    await photo(root);
    stopMusic();
    if (!alive) return;
    await PG.ui.celebrate('glam_show', { line: 'You are a fashion superstar!' });
    alive && menu(root);
  }
  async function photo(root) {
    const g = look();
    const card = document.createElement('div'); card.className = 'glam-photo pop-in';
    card.innerHTML = `<div class="gp-frame"><div class="gp-face"><img src="${(G.face || {}).img}" alt=""><canvas width="720" height="720"></canvas><div class="glam-gems"></div>
      ${g.glasses ? `<img class="glam-glasses" src="assets/glam/glasses.png" alt="" style="${glassStyle()}">` : ''}</div><div class="gp-model">${PG.char('point', { cls: 'cam-sm' })}</div></div><b>⭐ Superstar! ⭐</b>`;
    $('.runway', root).appendChild(card);
    const cv = $('canvas', card);
    if (g.paint && !drawLook._paint) { const im = new Image(); im._src = g.paint; im.src = g.paint; await new Promise(r => { im.onload = r; im.onerror = r; }); drawLook._paint = im; }
    drawLook(cv, g);
    $('.glam-gems', card).innerHTML = (g.gems || []).map(([x, y, e]) => `<span class="glam-gem" style="left:${x}%;top:${y}%">${e === 'gem' ? itemArt('gem', '💜') : e}</span>`).join('');
    const fl = $('.rw-flash', root); fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
    await say('photo'); await wait(2200);
  }

  /* ================= NAIL SALON ================= */
  const NAILC = [['pink', '#F58FB5'], ['purple', '#9F7BE0'], ['blue', '#6FB3EE'], ['mint', '#7FDCC0'], ['yellow', '#FFD95E'], ['red', '#E8505B'], ['orange', '#FF9F55'], ['gold', '#E2B63C'], ['silver', '#CBD3E3'], ['black', '#3A3347']];
  const NAILP = [['none', '⚪', 'Plain and shiny!'], ['dots', '⚫', 'Polka dots!'], ['stripes', '〰️', 'Stripes!'], ['tip', '🌙', 'Fancy tips!'], ['glit', '✨', 'Glitter!'], ['⭐', '⭐', 'A star!'], ['💖', '💖', 'A heart!'], ['🌸', '🌸', 'A flower!'], ['🦋', '🦋', 'A butterfly!']];
  function nails(root) {
    const s = look(); s.nails = s.nails || Array.from({ length: 5 }, () => ({ c: null, p: 'none' })); s.ring = s.ring || 0; let col = NAILC[0][1], pat = 'none', mode = 'c';
    root.setAttribute('style', PG.sceneBg('studio')); const F = [[44, 196, -42, 46, 104], [104, 70, -9, 44, 160], [164, 40, -1, 46, 176], [224, 62, 7, 44, 160], [280, 116, 17, 38, 122]];   // x, y, tilt, width, length of each finger
    const nail = (n, i, w) => { const c = n.c || '#EBB9A0', id = 'nl' + i; return `<g class="nail" data-i="${i}"><path id="${id}" d="M${-w * .34} 26 Q${-w * .4} -4 0 -8 Q${w * .4} -4 ${w * .34} 26 Q0 36 ${-w * .34} 26Z" fill="${c}" stroke="#4A2C1C" stroke-width="2.5"/><clipPath id="c${i}"><use href="#${id}"/></clipPath><g clip-path="url(#c${i})">${n.p === 'dots' ? [[-6, 4], [6, 10], [-5, 18], [5, 24]].map(d => `<circle cx="${d[0]}" cy="${d[1]}" r="3.2" fill="#fff"/>`).join('') : n.p === 'stripes' ? [2, 12, 22].map(y => `<path d="M-20 ${y + 5}L20 ${y - 3}" stroke="#fff" stroke-width="4"/>`).join('') : n.p === 'tip' ? '<path d="M-20 -10H20V3Q0 11 -20 3Z" fill="#fff"/>' : n.p === 'glit' ? Array.from({ length: 14 }, (_, k) => `<circle cx="${(k * 7) % 25 - 12}" cy="${(k * 11) % 36 - 6}" r="${1 + k % 3 * .7}" fill="${['#fff', '#FFE89A'][k % 2]}"/>`).join('') : ''}</g><path d="M${-w * .2} 2Q${-w * .24} 12 ${-w * .19} 20" stroke="#fff" stroke-width="3.5" fill="none" opacity=".75" stroke-linecap="round"/>${/[^a-z]/.test(n.p) ? `<text x="0" y="21" font-size="20" text-anchor="middle">${n.p}</text>` : ''}</g>`; };
    const RING = ['', '#F2CF63', '#CBD3E3', '#F58FB5'], hand = () => `<svg viewBox="0 0 340 400">${(() => { const shape = `${F.map(([x, y, a, w, l]) => `<g transform="translate(${x} ${y}) rotate(${a})"><rect x="${-w / 2}" y="-20" width="${w}" height="${l + 40}" rx="${w / 2}"/></g>`).join('')}<path d="M84 224Q90 196 120 194L262 200Q288 208 286 244Q286 300 256 344L254 410H122L116 356Q84 330 66 288Q70 250 84 224Z"/>`; return `<g fill="#4A2C1C" stroke="#4A2C1C" stroke-width="9" stroke-linejoin="round">${shape}</g><g fill="#A5673F">${shape}</g><path d="M120 262Q142 246 158 258M176 256Q198 244 216 256M104 300Q126 318 136 344" fill="none" stroke="#8A5230" stroke-width="4" stroke-linecap="round"/>`; })()}${F.map(([x, y, a, w, l], i) => `<g transform="translate(${x} ${y}) rotate(${a})">${i === 3 && s.ring ? `<rect x="${-w / 2 - 2}" y="${l - 26}" width="${w + 4}" height="11" rx="5" fill="${RING[s.ring]}" stroke="#4A2C1C" stroke-width="3"/><path d="M0 ${l - 40}l11 10-11 12-11-12z" fill="#C9B6F2" stroke="#4A2C1C" stroke-width="3"/>` : ''}${nail(s.nails[i], i, w)}</g>`).join('')}</svg>`;
    root.innerHTML = `<div class="activity glam glam-nails"><div class="nail-hand">${hand()}</div><div class="glam-row nc">${NAILC.map(([n, c]) => `<button class="glam-swatch" data-c="${c}" style="--c:${c}" aria-label="${n}"></button>`).join('')}</div><div class="glam-row np">${NAILP.map(([k, e, t]) => `<button class="wing-btn" data-p="${k}" aria-label="${t}">${e}</button>`).join('')}<button class="wing-btn" data-x="ring" aria-label="Ring">💍</button><button class="wing-btn" data-x="wash" aria-label="Wash">🫧</button><button class="wing-btn" data-x="mix" aria-label="Surprise">🎁</button></div></div>`;
    const H = $('.nail-hand', root), sel = () => { $$('.nc button', root).forEach(b => b.classList.toggle('on', b.dataset.c === col)); $$('.np [data-p]', root).forEach(b => b.classList.toggle('on', b.dataset.p === pat)); }, draw = () => { H.innerHTML = hand(); $$('.nail', H).forEach(n => n.onclick = () => { const i = +n.dataset.i; if (mode === 'p') s.nails[i].p = pat; else s.nails[i].c = col; if (!s.nails[i].c) s.nails[i].c = col; A.xylo(['C5', 'D5', 'E5', 'G5', 'A5'][i], 0, .3); PG.burst(H, 5); PG.store.save(); draw(); if (s.nails.every(x => x.c) && !s.nailWin) { s.nailWin = 1; A.fanfare(); A.say('All five nails! So fancy!'); } }); };
    $$('.nc button', root).forEach((b, i) => b.onclick = () => { col = b.dataset.c; mode = 'c'; A.pop(); sel(); A.say(NAILC[i][0] + '!'); });
    $$('.np [data-p]', root).forEach((b, i) => b.onclick = () => { pat = b.dataset.p; mode = 'p'; A.pop(); sel(); A.say(NAILP[i][2]); });
    $$('.np [data-x]', root).forEach(b => b.onclick = () => { const k = b.dataset.x; if (k === 'ring') { s.ring = (s.ring + 1) % 4; A.chime(); } else if (k === 'wash') { s.nails.forEach(n => { n.c = null; n.p = 'none'; }); s.nailWin = 0; A.whoosh(); } else { s.nails.forEach(n => { n.c = pick(NAILC)[1]; n.p = pick(NAILP)[0]; }); A.fanfare(); } PG.burst(H, 12); PG.store.save(); draw(); });
    draw(); sel(); PG.app.instruct('Nail salon! Pick a color, then tap a nail to paint it. Then add a sparkly design!', 'glam_nails'); nextBtn(root, 'Done', '💅', () => { stopMusic(); menu(root); });
  }

  /* ================= PHOTO SHOOT ================= */
  const PROPS = ['couch', 'heart_purse', 'feather_boa', 'disco_ball', 'neon_star', 'roses', 'trophy', 'mic_stand', 'shopping_bags', 'sneakers', 'perfume', 'jewelry_box', 'ring_light', 'photo_booth', 'wardrobe', 'limo', 'handbag', 'director_chair'];
  const BACKS = ['runway', 'stage', 'beach', 'garden', 'space', 'sea', 'winter', 'rainbow', 'forest', 'bedroom', 'village', 'castle_hub'], FRAMES = ['star', 'heart', 'film', 'rainbow'];
  function shoot(root) {
    const s = look(); s.shot = s.shot || { bg: 'runway', pose: 'hip', frame: 'star', props: [] }; const p = s.shot; let tab = 'pose'; root.setAttribute('style', PG.sceneBg('studio'));
    root.innerHTML = `<div class="activity glam glam-shoot"><div class="shot"><div class="shot-me"></div></div><div class="look-tabs">${[['pose', '💃🏾'], ['bg', '🖼️'], ['props', '👜'], ['frame', '⭐']].map(([k, e]) => `<button data-tab="${k}" aria-label="${k}">${e}</button>`).join('')}</div><div class="look-row"></div><button class="snap" aria-label="Take the picture">📸</button></div>`;
    const box = $('.shot', root), row = $('.look-row', root);
    const draw = () => { box.setAttribute('style', PG.sceneBg(p.bg)); box.className = 'shot f-' + p.frame; $('.shot-me', root).innerHTML = PG.char(p.pose, { cls: 'cam-lg' }); $$('.shot-p', box).forEach(x => x.remove()); p.props.forEach((k, i) => box.insertAdjacentHTML('beforeend', `<img class="shot-p p${i}" src="assets/decor/${k}.png" alt="">`)); PG.store.save(); };
    const fill = () => { $$('.look-tabs button', root).forEach(b => b.classList.toggle('on', b.dataset.tab === tab)); row.innerHTML = tab === 'pose' ? POSES.map(x => `<button class="wing-btn" data-v="${x[0]}">${x[1]}</button>`).join('') : tab === 'bg' ? BACKS.map(b => `<button class="wing-btn" data-v="${b}" style="${PG.sceneBg(b)}" aria-label="${b}"></button>`).join('') : tab === 'props' ? PROPS.map(k => `<button class="wing-btn" data-v="${k}" aria-label="${k}"><img src="assets/decor/${k}.png" alt=""></button>`).join('') : FRAMES.map((f, i) => `<button class="wing-btn" data-v="${f}">${['⭐', '💖', '🎞️', '🌈'][i]}</button>`).join('');
      const on = () => $$('button', row).forEach(b => b.classList.toggle('on', tab === 'props' ? p.props.includes(b.dataset.v) : p[tab] === b.dataset.v)); on();
      $$('button', row).forEach(b => b.onclick = () => { const v = b.dataset.v; if (tab === 'props') p.props = p.props.includes(v) ? p.props.filter(x => x !== v) : [...p.props, v].slice(-3); else p[tab] = v; A.sparkle(); draw(); on(); }); };
    $$('.look-tabs button', root).forEach(b => b.onclick = () => { tab = b.dataset.tab; A.pop(); fill(); });
    $('.snap', root).onclick = async () => { box.classList.remove('flash'); void box.offsetWidth; box.classList.add('flash'); A.pop(); PG.burst(box, 16); s.shots = (s.shots || 0) + 1; PG.store.save(); await A.say(pick(['Say cheese!', 'Beautiful!', 'What a superstar!'])); if (alive && s.shots % 4 === 0) { await PG.ui.celebrate('glam_photo', { line: 'What a great photo shoot!' }); } };
    draw(); fill(); PG.app.instruct('Photo shoot! Pick a pose, a place, and some fancy things. Then tap the camera!', 'glam_shoot');
  }

  PG.voiceData = PG.voiceData || {};
  PG.voiceData.glam = { lines: () => [...Object.values(G.lines || {}), ...(G.tools || []).map(t => t.say), ...(G.tools || []).flatMap(t => (t.colors || []).map(c => c[0] + '!')), 'You are a fashion superstar!', 'What a great photo shoot!', 'All five nails! So fancy!', ...RUNWAYS.map(x => x[2]), ...SONGS.map(x => x[2]), ...NAILC.map(x => x[0] + '!'), ...NAILP.map(x => x[2]), 'Say cheese!', 'Beautiful!', 'What a superstar!'] };
})();
