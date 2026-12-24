(() => {
  const POSTS = window.POSTS || [];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const NAMES = { launches: 'Launches', research: 'Research', 'open-source': 'Open Source', people: 'People', business: 'Business', xchange: 'Xchange' };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byDate = new Map(POSTS.map(p => [p.d, p]));

  // Day grid: one row per month, one square per day.
  function buildGrid(el) {
    if (!POSTS.length) return;
    // Grids start at the first daily note (1 Jan 2025); the older essays live in the lists.
    const first = (POSTS.find(p => p.d >= '2025-01-01') || POSTS[0]).d, last = POSTS[POSTS.length - 1].d;
    let y = +first.slice(0, 4), m = +first.slice(5, 7);
    const endY = +last.slice(0, 4), endM = +last.slice(5, 7);
    const rows = [];
    while (y < endY || (y === endY && m <= endM)) { rows.push([y, m]); if (++m > 12) { m = 1; y++; } }
    rows.reverse();
    let i = 0;
    const frag = document.createDocumentFragment();
    rows.forEach(([yy, mm]) => {
      const row = document.createElement('div');
      row.className = 'dg-row';
      const label = document.createElement('span');
      label.className = 'dg-m';
      label.textContent = MONTHS[mm - 1] + (mm === 1 || (yy === rows[0][0] && mm === rows[0][1]) ? ` ’${String(yy).slice(2)}` : '');
      row.appendChild(label);
      const days = new Date(yy, mm, 0).getDate();
      for (let d = 1; d <= 31; d++) {
        if (d > days) { row.appendChild(document.createElement('span')); continue; }
        const key = `${yy}-${String(mm).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const p = byDate.get(key);
        const cell = document.createElement(p ? 'a' : 'span');
        cell.className = 'dg-cell' + (p ? ' has' : '');
        if (p) {
          cell.href = 'posts/' + p.f;
          cell.dataset.c = p.c;
          cell.style.setProperty('--i', i++);
          cell.setAttribute('aria-label', `Day ${p.n}: ${p.t}`);
          cell._post = p;
          if (p === POSTS[POSTS.length - 1]) cell.classList.add('now');
        }
        row.appendChild(cell);
      }
      frag.appendChild(row);
    });
    el.appendChild(frag);
    if (!reduce) el.classList.add('anim');

    const tip = document.createElement('div');
    tip.className = 'dg-tip';
    el.appendChild(tip);
    const show = cell => {
      const p = cell._post; if (!p) return;
      const dt = new Date(p.d + 'T00:00:00');
      tip.dataset.c = p.c;
      tip.innerHTML = '';
      const b = document.createElement('b');
      b.textContent = `Day ${p.n}, ${dt.getDate()} ${MONTHS[dt.getMonth()]} ${dt.getFullYear()}, ${NAMES[p.c] || ''}`;
      tip.append(b, document.createTextNode(p.t));
      const r = cell.getBoundingClientRect(), g = el.getBoundingClientRect();
      tip.classList.add('on');
      let left = r.left - g.left + r.width / 2 - tip.offsetWidth / 2;
      left = Math.max(0, Math.min(left, g.width - tip.offsetWidth));
      tip.style.left = left + 'px';
      tip.style.top = (r.top - g.top - tip.offsetHeight - 12) + 'px';
    };
    const hide = () => tip.classList.remove('on');
    el.addEventListener('mouseover', e => e.target._post ? show(e.target) : hide());
    el.addEventListener('mouseleave', hide);
    el.addEventListener('focusin', e => e.target._post && show(e.target));
    el.addEventListener('focusout', hide);
  }
  document.querySelectorAll('[data-grid]').forEach(buildGrid);

  // Archive: shelf filter and search.
  const filters = document.querySelector('.filters');
  if (filters) {
    const input = filters.querySelector('input');
    const buttons = [...filters.querySelectorAll('button')];
    const items = [...document.querySelectorAll('.months li')];
    const months = [...document.querySelectorAll('.month')];
    const cells = [...document.querySelectorAll('.daygrid.big .dg-cell.has')];
    let cat = 'all';
    const none = document.createElement('p');
    none.className = 'none';
    none.textContent = 'No notes match. Try another word or pick All.';
    none.hidden = true;
    document.querySelector('.months').prepend(none);
    const apply = () => {
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      items.forEach(li => {
        const ok = (cat === 'all' || li.dataset.c === cat) && (!q || li.dataset.q.includes(q));
        li.classList.toggle('hide', !ok);
        if (ok) shown++;
      });
      months.forEach(m => m.classList.toggle('hide', !m.querySelector('li:not(.hide)')));
      cells.forEach(c => {
        const p = c._post;
        const ok = (cat === 'all' || p.c === cat) && (!q || p.t.toLowerCase().includes(q));
        c.classList.toggle('dim', !ok);
      });
      none.hidden = shown > 0;
      buttons.forEach(b => b.classList.toggle('on', b.dataset.f === cat));
    };
    buttons.forEach(b => b.addEventListener('click', () => {
      cat = b.dataset.f;
      history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat);
      apply();
    }));
    input.addEventListener('input', apply);
    const fromHash = location.hash.slice(1);
    if (buttons.some(b => b.dataset.f === fromHash)) cat = fromHash;
    apply();
  }

  // Reading progress on post pages.
  const bar = document.querySelector('.progress');
  if (bar) {
    const article = document.querySelector('.post');
    const update = () => {
      const r = article.getBoundingClientRect();
      const total = r.height - innerHeight;
      const done = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 1;
      bar.style.transform = `scaleX(${done})`;
    };
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
  }
  // Odometer: the day number rolls up to today.
  document.querySelectorAll('[data-odo]').forEach(el => {
    if (reduce) return;
    const n = el.textContent.trim();
    el.textContent = '';
    const sr = document.createElement('span');
    sr.className = 'sr';
    sr.textContent = n;
    el.appendChild(sr);
    [...n].forEach((d, i) => {
      const col = document.createElement('span');
      col.className = 'odo-d';
      col.setAttribute('aria-hidden', 'true');
      const strip = document.createElement('span');
      strip.className = 'odo-s';
      strip.style.setProperty('--i', i);
      for (let k = 0; k <= 9; k++) strip.appendChild(document.createElement('span')).textContent = k;
      col.appendChild(strip);
      el.appendChild(col);
      requestAnimationFrame(() => requestAnimationFrame(() => { strip.style.transform = `translateY(${-d}em)`; }));
    });
  });

  // Sections draw in as they scroll into view.
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => (io && !reduce ? io.observe(el) : el.classList.add('in')));

  // About page: the portrait redrawn as halftone dots, which grow in from the face.
  const fig = document.querySelector('[data-dots]');
  if (fig) {
    const img = new Image(), cv = fig.querySelector('canvas'), btn = fig.querySelector('.ab-toggle');
    const ctx = cv.getContext('2d');
    let dots = [], t0 = 0, px = -1e4, py = -1e4, raf = 0;
    const build = () => {
      const w = fig.clientWidth, h = fig.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = w < 420 ? 64 : 96, step = w / cols, rows = Math.ceil(h / step);
      const o = document.createElement('canvas'); o.width = cols; o.height = rows;
      const oc = o.getContext('2d'); oc.drawImage(img, 0, 0, cols, rows);
      const d = oc.getImageData(0, 0, cols, rows).data;
      dots = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const l = d[(y * cols + x) * 4] / 255;
        if (l > .94) continue;
        const cx = (x + .5) * step, cy = (y + .5) * step;
        dots.push({ cx, cy, r: Math.pow(1 - l, .85) * step * .6, delay: Math.hypot(cx / w - .5, cy / h - .36) * 1400 });
      }
    };
    const draw = now => {
      const t = reduce ? 1e9 : now - t0;
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#000'; ctx.beginPath();
      let busy = false;
      for (const p of dots) {
        let k = Math.min(1, Math.max(0, (t - p.delay) / 700));
        if (k < 1) busy = true;
        k = 1 - Math.pow(1 - k, 3);
        const near = Math.hypot(p.cx - px, p.cy - py);
        const lens = near < 90 ? 1 + .55 * (1 - near / 90) : 1;
        const r = p.r * k * lens;
        if (r > .2) { ctx.moveTo(p.cx + r, p.cy); ctx.arc(p.cx, p.cy, r, 0, 6.2832); }
      }
      ctx.fill();
      raf = busy ? requestAnimationFrame(draw) : 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const start = () => {
      try { build(); } catch (e) { return; }
      fig.classList.add('dots'); t0 = performance.now(); kick();
    };
    img.onload = start; img.src = fig.dataset.dots;
    btn.addEventListener('click', () => {
      const on = fig.classList.toggle('photo');
      btn.setAttribute('aria-pressed', on);
      btn.textContent = on ? 'Show the dots' : 'Show the photo';
    });
    if (!reduce) cv.addEventListener('pointermove', e => {
      const b = cv.getBoundingClientRect(); px = e.clientX - b.left; py = e.clientY - b.top; kick();
    });
    cv.addEventListener('pointerleave', () => { px = py = -1e4; kick(); });
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (fig.classList.contains('dots')) { build(); t0 = -1e9; kick(); } }, 150); });
  }

  // Cursor that inverts what it passes over, for mouse users.
  if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const c = document.createElement('div');
    c.className = 'cursor';
    c.setAttribute('aria-hidden', 'true');
    document.body.appendChild(c);
    let x = 0, y = 0, cx = 0, cy = 0, moving = false;
    addEventListener('pointermove', e => {
      x = e.clientX; y = e.clientY; c.classList.add('on');
      c.classList.toggle('big', !!e.target.closest('a, button, input'));
      if (!moving) { moving = true; requestAnimationFrame(follow); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => c.classList.remove('on'));
    function follow() {
      cx += (x - cx) * .22; cy += (y - cy) * .22;
      c.style.transform = `translate(${cx}px, ${cy}px)`;
      if (Math.abs(x - cx) + Math.abs(y - cy) > .3) requestAnimationFrame(follow); else moving = false;
    }
  }
})();
