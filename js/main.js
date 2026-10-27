(() => {
  const root = document.documentElement;
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme ---------- */
  const preferred = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  root.dataset.theme = store.get('theme') || preferred;
  document.getElementById('theme').addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('theme', next);
  });

  /* ---------- Name letters (one page-load moment) ---------- */
  let n = 0;
  document.querySelectorAll('#name span').forEach(line => {
    const text = line.textContent;
    line.textContent = '';
    line.style.overflow = 'hidden';
    [...text].forEach(c => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.style.setProperty('--i', n++);
      s.textContent = c;
      line.appendChild(s);
    });
  });

  /* ---------- Language ---------- */
  let lang = store.get('lang') || 'uz';
  let typeTimer;

  function typeRoles() {
    clearTimeout(typeTimer);
    const el = document.getElementById('role');
    const words = I18N[lang].roles;
    if (reduce) { el.textContent = words[0]; return; }
    let w = 0, c = 0, del = false;
    const tick = () => {
      const word = words[w];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return (typeTimer = setTimeout(tick, 1400)); }
      if (del && c === 0) { del = false; w = (w + 1) % words.length; }
      c += del ? -1 : 1;
      typeTimer = setTimeout(tick, del ? 35 : 80);
    };
    tick();
  }

  function setLang(l) {
    lang = l;
    store.set('lang', l);
    root.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = I18N[l][el.dataset.i18n]; });
    document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    typeRoles();
  }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- Skills as layers ---------- */
  const layers = document.getElementById('layers');
  function renderLayers(tab) {
    layers.innerHTML = '';
    SKILLS[tab].forEach(([name, level], i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);
      li.innerHTML = '<button aria-label="Toggle layer">👁</button><span></span><div class="bar"><i></i></div>';
      li.querySelector('span').textContent = name;
      li.querySelector('i').style.width = level + '%';
      li.querySelector('button').addEventListener('click', () => li.classList.toggle('off'));
      layers.appendChild(li);
    });
  }
  document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach(x => x.classList.toggle('on', x === b));
    renderLayers(b.dataset.tab);
  }));

  /* ---------- Cursor tags follow the pointer over the canvas ---------- */
  const canvas = document.getElementById('canvas');
  if (!reduce) {
    canvas.addEventListener('pointermove', e => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      canvas.querySelectorAll('.cursor').forEach(c => {
        const d = +c.dataset.depth;
        c.style.translate = `${x * d * 2}px ${y * d * 2}px`;
      });
    });
    canvas.addEventListener('pointerleave', () => canvas.querySelectorAll('.cursor').forEach(c => (c.style.translate = '0 0')));
  }

  /* ---------- Draggable stickers ---------- */
  document.querySelectorAll('[data-drag]').forEach(el => {
    let sx, sy, ox = 0, oy = 0;
    el.addEventListener('pointerdown', e => {
      el.setPointerCapture(e.pointerId);
      sx = e.clientX - ox; sy = e.clientY - oy;
      const move = ev => { ox = ev.clientX - sx; oy = ev.clientY - sy; el.style.transform = `translate(${ox}px,${oy}px)`; };
      const up = () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
    });
  });

  /* ---------- Tilt on work cards ---------- */
  if (!reduce) {
    document.querySelectorAll('.tilt').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      card.addEventListener('pointerleave', () => (card.style.transform = ''));
    });
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  renderLayers('design');
  setLang(lang);
})();
