(() => {
  const POSTS = window.POSTS || [];
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const NAMES = { launches: 'Launches', research: 'Research', 'open-source': 'Open Source', people: 'People', business: 'Business', xchange: 'Xchange' };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const byDate = new Map(POSTS.map(p => [p.d, p]));

  // Day grid: one row per month, one square per day.
  function buildGrid(el) {
    if (!POSTS.length) return;
    const first = POSTS[0].d, last = POSTS[POSTS.length - 1].d;
    let y = +first.slice(0, 4), m = +first.slice(5, 7);
    const endY = +last.slice(0, 4), endM = +last.slice(5, 7);
    const rows = [];
    while (y < endY || (y === endY && m <= endM)) { rows.push([y, m]); if (++m > 12) { m = 1; y++; } }
    if (el.dataset.grid === 'hero') rows.reverse();
    let i = 0;
    const frag = document.createDocumentFragment();
    rows.forEach(([yy, mm]) => {
      const row = document.createElement('div');
      row.className = 'dg-row';
      const label = document.createElement('span');
      label.className = 'dg-m';
      label.textContent = MONTHS[mm - 1] + (mm === 1 || rows.length < 4 ? ` ’${String(yy).slice(2)}` : '');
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
})();
