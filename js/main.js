(() => {
  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- Mavzu ---------- */
  const themeBtn = $('#theme');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      store.set('theme', next);
    });
  }

  /* ---------- Ism harflari ---------- */
  let letterIndex = 0;
  $$('#name span').forEach((line) => {
    const text = line.textContent;
    line.textContent = '';
    line.style.overflow = 'hidden';
    [...text].forEach((ch) => {
      const s = document.createElement('span');
      s.className = 'ch';
      s.style.setProperty('--i', letterIndex++);
      s.textContent = ch;
      line.appendChild(s);
    });
  });

  /* ---------- Til ---------- */
  let lang = store.get('lang') || 'uz';
  let typeTimer;
  let currentTab = 'design';

  function typeRoles() {
    clearTimeout(typeTimer);
    const el = $('#role');
    if (!el || !I18N[lang]) return;
    const words = I18N[lang].roles;
    if (reduce) { el.textContent = words[0]; return; }

    let word = 0, char = 0, deleting = false;
    const tick = () => {
      const current = words[word];
      el.textContent = current.slice(0, char);
      if (!deleting && char === current.length) {
        deleting = true;
        typeTimer = setTimeout(tick, 1500);
        return;
      }
      if (deleting && char === 0) {
        deleting = false;
        word = (word + 1) % words.length;
      }
      char += deleting ? -1 : 1;
      typeTimer = setTimeout(tick, deleting ? 32 : 78);
    };
    tick();
  }

  function renderLayers(tab) {
    const list = $('#layers');
    if (!list) return;
    currentTab = tab;
    list.textContent = '';
    const panel = $('#layers-panel');
    if (panel) panel.setAttribute('aria-labelledby', 'tab-' + tab);

    (SKILLS[tab] || []).forEach((skill, i) => {
      const li = document.createElement('li');
      li.style.setProperty('--i', i);

      const eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'eye';
      eye.textContent = '👁';
      eye.setAttribute('aria-pressed', 'true');
      eye.setAttribute('aria-label', I18N[lang].skill_toggle);
      eye.addEventListener('click', () => {
        const off = li.classList.toggle('off');
        eye.setAttribute('aria-pressed', String(!off));
      });

      const name = document.createElement('span');
      name.textContent = skill[lang];

      const dots = document.createElement('span');
      dots.className = 'dots';
      dots.setAttribute('role', 'img');
      dots.setAttribute('aria-label', I18N[lang].skill_level.replace('{n}', skill.level));
      for (let d = 0; d < 5; d++) {
        const dot = document.createElement('i');
        if (d < skill.level) dot.className = 'on';
        dots.appendChild(dot);
      }

      li.append(eye, name, dots);
      list.appendChild(li);
    });

    $$('[data-tab]').forEach((btn) => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', String(on));
      btn.tabIndex = on ? 0 : -1;
    });
  }

  function buildScene(p, s) {
    const make = (tag, cls, text) => {
      const node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text != null) node.textContent = text;
      return node;
    };

    const scene = make('div', 'scene');
    scene.setAttribute('aria-hidden', 'true');

    const leaf = make('div', 'scene-leaf');
    leaf.innerHTML = '<svg viewBox="0 0 240 260" fill="none"><defs><linearGradient id="dehqonLeaf" x1="40" y1="20" x2="210" y2="240" gradientUnits="userSpaceOnUse"><stop stop-color="#B9F36B"/><stop offset="1" stop-color="#2E7D50"/></linearGradient></defs><path d="M120 8C196 58 206 170 120 252 34 170 44 58 120 8Z" fill="url(#dehqonLeaf)"/><path d="M120 24v210" stroke="#0A2416" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/><g stroke="#0A2416" stroke-opacity=".3" stroke-width="2" stroke-linecap="round"><path d="M120 66 74 46M120 66l46-20"/><path d="M120 104 58 80M120 104l62-24"/><path d="M120 142l-56-16M120 142l56-16"/><path d="M120 180l-44-4M120 180l44-4"/><path d="M120 214l-26 8M120 214l26 8"/></g></svg>';
    scene.appendChild(leaf);

    const brand = make('div', 'scene-brand');
    if (p.logo) {
      const logo = make('img', 'scene-logo');
      logo.src = p.logo;
      logo.alt = '';
      logo.width = 38;
      logo.height = 38;
      logo.loading = 'lazy';
      brand.appendChild(logo);
    }
    const brandText = make('span', 'scene-brandtext');
    brandText.append(
      make('b', null, 'DehqonAI'),
      make('em', null, lang === 'en' ? 'Smart farming platform' : 'Aqlli agro platforma')
    );
    brand.appendChild(brandText);
    scene.appendChild(brand);

    const panel = make('div', 'scene-panel');

    const top = make('div', 'scene-top');
    const status = make('span', 'scene-status');
    status.append(make('i', 'live-dot'), document.createTextNode(s.status));
    top.append(status, make('span', 'scene-time', s.time));

    const score = make('div', 'scene-score');
    score.append(make('b', null, s.score), make('span', null, s.scoreLabel));

    const meter = make('div', 'scene-meter');
    const fill = make('i');
    fill.style.width = s.score;
    meter.appendChild(fill);

    const advice = make('p', 'scene-advice');
    advice.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c3.5 4.5 5 7 5 9.5a5 5 0 0 1-10 0C7 10 8.5 7.5 12 3Z"/></svg>';
    advice.appendChild(document.createTextNode(s.advice));

    panel.append(
      top,
      score,
      make('p', 'scene-disease', s.disease),
      make('p', 'scene-crop', s.crop),
      meter,
      advice
    );
    scene.appendChild(panel);

    return scene;
  }

  function renderProjects() {
    const wrap = $('#projects');
    if (!wrap) return;
    wrap.textContent = '';

    PROJECTS.forEach((p) => {
      const copy = p[lang] || p.uz;
      const article = document.createElement('article');
      article.className = 'project' + (p.featured ? ' featured' : '');

      const primary = p.live || p.bot || p.code || '#';
      const cover = document.createElement('a');
      cover.className = 'project-cover';
      cover.href = primary;
      cover.target = '_blank';
      cover.rel = 'noopener';

      const coverLabel = document.createElement('span');
      coverLabel.className = 'sr-only';
      coverLabel.textContent = copy.title;
      cover.appendChild(coverLabel);

      if (p.scene && p.sceneText) {
        cover.classList.add('has-scene');
        cover.appendChild(buildScene(p, p.sceneText[lang] || p.sceneText.uz));
      } else if (p.cover) {
        const img = document.createElement('img');
        img.className = 'cover-img';
        img.src = p.cover;
        img.alt = '';
        img.loading = 'lazy';
        img.width = 990;
        img.height = 851;
        cover.appendChild(img);
      } else {
        const art = document.createElement('div');
        art.className = 'art ' + (p.art || 'w1');
        art.innerHTML = p.art === 'w2'
          ? '<u></u><u></u><u></u>'
          : p.art === 'w3' ? '<s></s>' : '<i></i><i></i><i></i>';
        cover.appendChild(art);
      }

      if (p.featured) {
        const flag = document.createElement('span');
        flag.className = 'project-flag';
        flag.textContent = I18N[lang].featured;
        article.appendChild(flag);
      }

      if (p.logo && !p.scene) {
        const logo = document.createElement('img');
        logo.className = 'project-logo';
        logo.src = p.logo;
        logo.alt = '';
        logo.loading = 'lazy';
        logo.width = 58;
        logo.height = 58;
        cover.appendChild(logo);
      }

      const body = document.createElement('div');
      body.className = 'project-body';

      const h3 = document.createElement('h3');
      h3.textContent = copy.title;

      const desc = document.createElement('p');
      desc.textContent = copy.desc;

      const tags = document.createElement('ul');
      tags.className = 'tags';
      (p.tags || []).forEach((t) => {
        const li = document.createElement('li');
        li.textContent = t;
        tags.appendChild(li);
      });

      const links = document.createElement('div');
      links.className = 'project-links';
      const addLink = (href, label) => {
        if (!href) return;
        const a = document.createElement('a');
        a.href = href;
        a.target = '_blank';
        a.rel = 'noopener';
        a.textContent = label + ' ↗';
        links.appendChild(a);
      };
      addLink(p.live, I18N[lang].link_live);
      addLink(p.bot, I18N[lang].link_bot);
      addLink(p.code, I18N[lang].link_code);

      body.append(h3, desc, tags, links);
      article.append(cover, body);
      wrap.appendChild(article);
    });

    const more = document.createElement('a');
    more.className = 'project project-more';
    more.href = CONTACT.github;
    more.target = '_blank';
    more.rel = 'noopener';

    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↗';

    const moreTitle = document.createElement('h3');
    moreTitle.textContent = I18N[lang].more_t;

    const moreDesc = document.createElement('p');
    moreDesc.textContent = I18N[lang].more_d;

    const moreLink = document.createElement('span');
    moreLink.className = 'more-link';
    moreLink.textContent = I18N[lang].more_link + ' ↗';

    more.append(arrow, moreTitle, moreDesc, moreLink);
    wrap.appendChild(more);
  }

  function setLang(next) {
    lang = next;
    store.set('lang', next);
    root.lang = next;

    $$('[data-i18n]').forEach((el) => {
      const value = I18N[next][el.dataset.i18n];
      if (value !== undefined) el.textContent = value;
    });

    $$('[data-i18n-aria]').forEach((el) => {
      const value = I18N[next][el.dataset.i18nAria];
      if (value !== undefined) el.setAttribute('aria-label', value);
    });

    $$('[data-lang]').forEach((btn) => {
      const on = btn.dataset.lang === next;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    renderLayers(currentTab);
    renderProjects();
    typeRoles();
  }

  $$('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });

  /* ---------- Koʻnikma tablari ---------- */
  const tabButtons = $$('[data-tab]');
  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => renderLayers(btn.dataset.tab));
    btn.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const i = tabButtons.indexOf(btn);
      const next = tabButtons[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabButtons.length) % tabButtons.length];
      renderLayers(next.dataset.tab);
      next.focus();
    });
  });

  /* ---------- Mobil menyu ---------- */
  const top = $('#top');
  const burger = $('#burger');
  const setMenu = (open) => {
    if (!top || !burger) return;
    top.dataset.navOpen = String(open);
    burger.setAttribute('aria-expanded', String(open));
  };
  if (burger) burger.addEventListener('click', () => setMenu(top.dataset.navOpen !== 'true'));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', (e) => {
    if (top && top.dataset.navOpen === 'true' && !top.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });
  matchMedia('(min-width: 901px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });

  /* ---------- Kursor teglari ---------- */
  const canvas = $('#canvas');
  if (canvas && !reduce && matchMedia('(pointer: fine)').matches) {
    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      $$('.cursor', canvas).forEach((c) => {
        c.style.translate = `${x * +c.dataset.depth * 2}px ${y * +c.dataset.depth * 2}px`;
      });
    });
    canvas.addEventListener('pointerleave', () => {
      $$('.cursor', canvas).forEach((c) => (c.style.translate = '0 0'));
    });
  }

  /* ---------- Sudraladigan stikerlar ---------- */
  $$('[data-drag]').forEach((el) => {
    let startX, startY, offsetX = 0, offsetY = 0, active = false;

    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      active = true;
      el.setPointerCapture(e.pointerId);
      startX = e.clientX - offsetX;
      startY = e.clientY - offsetY;
      e.preventDefault();
    });

    el.addEventListener('pointermove', (e) => {
      if (!active) return;
      offsetX = e.clientX - startX;
      offsetY = e.clientY - startY;
      el.style.transform = `translate(${offsetX}px,${offsetY}px)`;
    });

    const end = () => { active = false; };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  });

  /* ---------- Kartochkalarda 3D tilt ---------- */
  if (!reduce && matchMedia('(hover: hover)').matches) {
    $$('.tilt').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- Scroll animatsiyasi ---------- */
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Boshlash ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
  setLang(lang);
})();
