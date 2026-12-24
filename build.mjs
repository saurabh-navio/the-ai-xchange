// Builds the static site from posts/*.md into docs/. Run: node build.mjs
import fs from 'node:fs';
import path from 'node:path';

const SITE = { title: 'The AI Xchange', url: 'https://saurabh-navio.github.io/the-ai-xchange', author: 'Saurabh', start: Date.UTC(2022, 10, 30) };
const CATS = ['Launches', 'Research', 'Open Source', 'People', 'Business', 'Xchange'];
const OUT = 'docs';
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

function inline(s) {
  return esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith('http') ? ' rel="noopener"' : ''}>${t}</a>`)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s.,;:!?)]|$)/g, '$1<em>$2</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

function md(src) {
  const out = []; let para = [], list = null;
  const flush = () => {
    if (para.length) out.push(`<p>${inline(para.join(' '))}</p>`), para = [];
    if (list) out.push(`<${list.tag}>${list.items.map(i => `<li>${inline(i)}</li>`).join('')}</${list.tag}>`), list = null;
  };
  for (const line of src.split('\n')) {
    const t = line.trim(), ul = t.match(/^[-*] (.*)/), ol = t.match(/^\d+\. (.*)/), h = t.match(/^(#{1,3}) (.*)/);
    if (t.startsWith('<div class="sources"')) { flush(); out.push('<aside class="sources">'); continue; }
    if (t === '</div>') { flush(); out.push('</aside>'); continue; }
    if (!t) { flush(); continue; }
    if (h) { flush(); out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); continue; }
    if (ul || ol) {
      if (para.length) flush();
      const tag = ul ? 'ul' : 'ol';
      if (!list || list.tag !== tag) { flush(); list = { tag, items: [] }; }
      list.items.push((ul || ol)[1]); continue;
    }
    if (list) flush();
    para.push(t);
  }
  flush();
  return out.join('\n');
}

function frontMatter(raw) {
  const [, fm, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const data = {};
  for (const l of fm.split('\n')) {
    const m = l.match(/^(\w+):\s*(.*)$/); if (!m) continue;
    let v = m[2].trim();
    if (v.startsWith('[')) v = v.slice(1, -1).split(',').map(x => x.trim()).filter(Boolean);
    else if (v.startsWith('"')) v = JSON.parse(v);
    else if (v === 'true') v = true;
    data[m[1]] = v;
  }
  return { data, body };
}

const posts = fs.readdirSync('posts').filter(f => f.endsWith('.md')).sort().map(f => {
  const { data, body } = frontMatter(fs.readFileSync(path.join('posts', f), 'utf8'));
  const date = f.slice(0, 10), [y, mo, d] = date.split('-').map(Number);
  const cat = data.categories[0];
  const words = body.replace(/<[^>]+>/g, '').split(/\s+/).length;
  const firstPara = body.split('\n\n').find(p => p.trim() && !p.startsWith('<') && !p.startsWith('#') && !p.startsWith('-')) || '';
  return {
    ...data, date, y, mo, d, cat, catSlug: slugify(cat), file: `${date}-${f.slice(11, -3)}.html`,
    day: Math.round((Date.UTC(y, mo - 1, d) - SITE.start) / 864e5),
    nice: `${d} ${MONTHS[mo - 1]} ${y}`, mins: Math.max(1, Math.ceil(words / 200)),
    excerpt: firstPara.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').trim(), html: md(body),
  };
});

const fonts = root => ['archivo', 'newsreader'].map(f => `<link rel="preload" href="${root}assets/fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('');
const words = s => esc(s).split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');

function page({ title, desc, root, body, cls = '', cat = '' }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${fonts(root)}
<meta name="theme-color" content="#000000">
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="${root}assets/style.css">
<link rel="alternate" type="application/rss+xml" title="${SITE.title}" href="${root}feed.xml">
</head>
<body class="${cls}"${cat ? ` data-cat="${cat}"` : ''}>
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><div class="wrap nav-in">
  <a class="mark" href="${root}index.html"><span class="mark-x" aria-hidden="true">X</span><span>The AI Xchange</span></a>
  <nav><a href="${root}archive.html">Archive</a><a href="${root}about.html">About</a><a href="${root}feed.xml">RSS</a></nav>
</div></header>
<main id="main">${body}</main>
<footer class="foot dark"><div class="wrap foot-in">
  <p class="foot-big">One note on AI, every day.</p>
  <p>Written by ${SITE.author} in Bengaluru. Every news line links to the page it came from.</p>
  <p><a href="${root}archive.html">Archive</a> <a href="${root}about.html">About</a> <a href="${root}feed.xml">RSS</a></p>
</div></footer>
<script src="${root}assets/posts.js"></script>
<script src="${root}assets/app.js"></script>
</body>
</html>`;
}

const catTag = (p, root) => `<a class="cat" data-c="${p.catSlug}" href="${root}archive.html#${p.catSlug}">${p.cat}</a>`;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(`${OUT}/posts`, { recursive: true });
fs.cpSync('assets', `${OUT}/assets`, { recursive: true });
fs.writeFileSync(`${OUT}/.nojekyll`, '');

// Post pages
posts.forEach((p, i) => {
  const prev = posts[i - 1], next = posts[i + 1];
  const pager = `<nav class="pager">
    ${prev ? `<a class="prev" href="${prev.file}"><span>Day ${prev.day}</span><strong>${esc(prev.title)}</strong></a>` : '<span></span>'}
    ${next ? `<a class="next" href="${next.file}"><span>Day ${next.day}</span><strong>${esc(next.title)}</strong></a>` : '<span></span>'}
  </nav>`;
  const body = `<div class="progress"></div>
<article class="post wrap">
  <header class="post-head">
    <div class="dayno" aria-hidden="true"><span>Day</span><b data-n="${p.day}">${p.day}</b></div>
    <div class="post-meta">${catTag(p, '../')}<time datetime="${p.date}">${p.nice}</time><span>${p.mins} min read</span></div>
    <h1 class="split">${words(p.title)}</h1>
    <p class="dek">${esc(p.subtitle || '')}</p>
  </header>
  <div class="prose">${p.html}</div>
  ${p.tags?.length ? `<p class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
  ${pager}
</article>`;
  fs.writeFileSync(`${OUT}/posts/${p.file}`, page({ title: `${p.title} | ${SITE.title}`, desc: p.subtitle || '', root: '../', body, cls: 'is-post', cat: p.catSlug }));
});

// Home
const latest = [...posts].reverse();
const lead = latest[0];
const counts = CATS.map(c => [c, posts.filter(p => p.cat === c).length]);
const max = Math.max(...counts.map(c => c[1]));
const home = `<section class="hero dark"><div class="wrap hero-in">
  <div class="hero-copy">
    <p class="hero-day">Day <strong data-odo>${lead.day}</strong></p>
    <h1 class="split">${words('One short note on AI and tech, every day.')}</h1>
    <p class="hero-sub">I'm Saurabh: biotechnologist, food entrepreneur and physics teacher in Bengaluru. I'm reading the AI era one day at a time, counting from the night ChatGPT launched on 30 November 2022.</p>
    <p class="hero-cta"><a class="btn" href="posts/${lead.file}">Read today's note</a><a class="btn ghost" href="archive.html">See every day</a></p>
  </div>
  <figure class="grid-wrap"><div class="daygrid" data-grid="hero"></div><figcaption><span>Each square is one day. Its shape is the shelf.</span><span class="legend">${CATS.map(c => `<i data-c="${slugify(c)}">${c}</i>`).join('')}</span></figcaption></figure>
</div></section>
<div class="ticker" role="region" aria-label="Latest notes"><div class="ticker-in">${[0, 1].map(k => `<p${k ? ' aria-hidden="true"' : ''}>${latest.slice(0, 10).map(p => `<a href="posts/${p.file}"${k ? ' tabindex="-1"' : ''}><b>${p.day}</b>${esc(p.title)}</a>`).join('')}</p>`).join('')}</div></div>
<section class="lead wrap" data-reveal>
  <div class="lead-meta">${catTag(lead, '')}<time datetime="${lead.date}">${lead.nice}</time></div>
  <h2><a href="posts/${lead.file}">${esc(lead.title)}</a></h2>
  <p class="dek">${esc(lead.subtitle || '')}</p>
  <p class="lead-ex">${esc(lead.excerpt)}</p>
  <a class="more" href="posts/${lead.file}">Keep reading</a>
</section>
<section class="recent wrap" data-reveal>
  <h2 class="sec">Earlier notes</h2>
  <ol class="rows">${latest.slice(1, 9).map(p => `<li data-c="${p.catSlug}"><a href="posts/${p.file}"><span class="r-day">${p.day}</span><span class="r-t"><strong>${esc(p.title)}</strong><em>${esc(p.subtitle || '')}</em></span><span class="r-c" data-c="${p.catSlug}">${p.cat}</span></a></li>`).join('')}</ol>
  <a class="more" href="archive.html">All ${posts.length} notes</a>
</section>
<section class="shelves wrap" data-reveal>
  <h2 class="sec">Six shelves</h2>
  <p class="sec-sub">Notes per shelf, all ${posts.length} days.</p>
  <ul class="bars">${counts.map(([c, n]) => `<li><a href="archive.html#${slugify(c)}" data-c="${slugify(c)}"><span class="b-name">${c}</span><span class="b-bar" style="--w:${(n / max * 100).toFixed(1)}%"></span><span class="b-n">${n}</span></a></li>`).join('')}</ul>
</section>`;
fs.writeFileSync(`${OUT}/index.html`, page({ title: `${SITE.title}: one note on AI, every day`, desc: 'A daily note on AI and technology by Saurabh, from Bengaluru.', root: '', body: home, cls: 'is-home' }));

// Archive
const byMonth = {};
latest.forEach(p => (byMonth[`${MONTHS[p.mo - 1]} ${p.y}`] ||= []).push(p));
const archive = `<section class="page-head wrap"><h1 class="split">${words('Every day so far')}</h1><p class="dek">${posts.length} notes, newest first. Filter by shelf or search by any word.</p>
  <div class="filters"><button class="on" data-f="all">All</button>${CATS.map(c => `<button data-f="${slugify(c)}" data-c="${slugify(c)}">${c}</button>`).join('')}<input type="search" placeholder="Search notes" aria-label="Search notes"></div>
  <div class="daygrid big" data-grid="archive"></div>
</section>
<section class="wrap months">${Object.entries(byMonth).map(([m, ps]) => `<div class="month"><h2>${m} <span>${ps.length}</span></h2><ol class="rows">${ps.map(p => `<li data-c="${p.catSlug}" data-q="${esc((p.title + ' ' + (p.subtitle || '') + ' ' + (p.tags || []).join(' ')).toLowerCase())}"><a href="posts/${p.file}"><span class="r-day">${p.day}</span><span class="r-t"><strong>${esc(p.title)}</strong><em>${p.nice}</em></span><span class="r-c" data-c="${p.catSlug}">${p.cat}</span></a></li>`).join('')}</ol></div>`).join('')}</section>`;
fs.writeFileSync(`${OUT}/archive.html`, page({ title: `Archive | ${SITE.title}`, desc: 'Every note on The AI Xchange.', root: '', body: archive, cls: 'is-archive' }));

// About
const SHELF_LINES = {
  Launches: 'New models and products, the day they ship.',
  Research: 'Papers and studies, in plain words.',
  'Open Source': 'What you can download and run yourself.',
  People: 'The people building AI, using it, and pushing back.',
  Business: 'Money, chips, law and policy.',
  Xchange: 'My own takes, and the Sunday roundup.',
};
const ROOTS = [
  ['Biotechnology', 'My first degree. Living systems, and the habit of measuring them carefully.'],
  ['Indian baking', 'A first decade spent selling yeast, improvers, creams and fillings for Rich Products, AB Mauri and Bakels, from Pune to Punjab to the Northeast. And an MBA in marketing from IMT Ghaziabad.'],
  ['My own food companies', "Federal Ingredients and Solutions, a bakery ingredients business I started in Delhi. Edible Titans, which runs food outlets in Bengaluru's corporate campuses and residential communities, with our own brands Freshly Desi, Jonetsu Coffee Roasters and ARKA filter coffee decoction."],
  ['BRWeNA', 'The kombucha company I co-founded in Bengaluru. Kombucha is applied microbiology in a bottle, which is where my training finally caught up with my career.'],
  ['Teaching', 'Physics, maths and applied maths, Class VII to XII, for CBSE boards, JEE and NEET.'],
  ['ClayTex AI Labs', 'AI tools for Indian classrooms. Our first, Step Marks, marks answer sheets step by step, the way a board examiner does, so a student can see where each mark was won or lost.'],
  ['Vani Board', 'A voice-first maths and physics board I built at the Wispr Flow x Scaler hackathon. A teacher speaks in English, Hindi, Bengali, Gujarati or Punjabi, and the maths lands on the board.'],
  ['AI research', 'Where I am heading. The question I keep coming back to is how a system comes to learn what it learns.'],
];
const STORY = [
  'The order went out at two in the morning. A small program I had written at a hackathon a few days earlier, and then forgotten, sent a message to one of our suppliers on WhatsApp, in a mix of Kannada and English. Flour. Sugar. The usual. Nobody on my team saw it go. We found out the next morning, when the stock was already sitting in the cafe: the right quantities, from the right vendor, and nobody had approved a thing.',
  'I stood there longer than I needed to. It was not the cleverness that held me. It was how little cleverness it had taken. The model was the easy part. The real work was everything I had done, without quite noticing, to make my small corner of the world readable to a machine: suppliers in a list, reorder levels in code, a phone number it could talk through.',
  'I should not have been surprised. I trained first as a biotechnologist, and biotechnology is mostly the patience of waiting for something invisible to do its work. You set the conditions. You feed the culture. You wait. Then you learn, slowly, to read what it did.',
  'For my first decade after that, the invisible things I worked with were yeast and bread improvers. I sold them for Rich Products, AB Mauri and Bakels, on a map that ran from Pune to Punjab to the Northeast, and I learnt how a bakery owner decides, at five in the morning, whether your product earns a second order. Then I crossed the counter and started my own: Federal Ingredients in Delhi, and Edible Titans in Bengaluru, which runs food outlets on office campuses and in housing communities. BRWeNA, the kombucha company I co-founded, is where the training finally caught up with the career. A living culture, starter cultures and pH strips, and a great deal of measuring.',
  'All this while, I taught. Physics, maths and applied maths, to students from Class VII to the JEE and NEET years. Teaching shows you where understanding breaks, and it is almost never at the answer. It is at a step: the sign that flipped, the unit that went missing, the line a student skipped because it looked obvious. So when I founded ClayTex AI Labs to build AI tools for classrooms, the first one was Step Marks. It marks an answer sheet step by step, the way a board examiner does, so a student can see exactly where each mark was won and where it was lost.',
  "It is also why I built Vani Board. Every minute a teacher spends writing on the board is a minute with their back to the class. In the five-hour finale of the Wispr Flow x Scaler hackathon, on Scaler's campus in Electronic City, I made a board that listens instead. The teacher says a circuit, and the wiring draws itself and the current is worked out. The teacher asks for benzene, and it arrives as a 3D model you can turn. The teacher speaks an equation in English, Hindi, Bengali, Gujarati or Punjabi, even all of them in one sentence, and it is typeset and solved, line by line.",
  'Somewhere in all of this, my question changed. I stopped asking only what these systems can do, and started asking how they come to know what they know. What happens inside a model, between the question and the answer, is the work I want to spend the next part of my life on.',
  'This blog is how I am getting there. One note every day from 1 January 2025, counting from the night ChatGPT launched on 30 November 2022. I read the news where it was made, and I write down what it means for a classroom, a kitchen or a small company. Some days it is a model launch. Some days it is a strike, or a lawsuit, or a quiet paper that will matter in five years.',
  'A culture in a jar. A sheet of answers with one step missing. A machine that orders flour at two in the morning. I have spent my working life learning to read things that cannot explain themselves. This is me, still reading.',
];

const first = posts[0];
const about = `<section class="ab-hero"><div class="wrap ab-in">
  <div class="ab-copy">
    <p class="ab-kicker">Day <strong>${lead.day}</strong> of reading the AI era</p>
    <h1 class="split">${words("Hi, I'm Saurabh.")}</h1>
    <p class="ab-lede">Biotechnologist, food entrepreneur, physics teacher, builder of small AI tools. I have spent my life learning to read things that cannot explain themselves: dough, a living culture in a jar, a student&#39;s answer sheet. Now I am learning to read machines that learn.</p>
    <p class="ab-cta"><a class="btn inv" href="posts/${lead.file}">Read today's note</a><a class="btn inv ghost" href="posts/${first.file}">Start from day one</a></p>
  </div>
  <figure class="ab-photo" data-dots="assets/img/saurabh-dots.png">
    <img src="assets/img/saurabh.jpg" srcset="assets/img/saurabh-600.jpg 600w, assets/img/saurabh.jpg 900w" sizes="(max-width: 900px) 90vw, 460px" width="900" height="1107" alt="Portrait of Saurabh, in black and white">
    <canvas aria-hidden="true"></canvas>
    <figcaption><button type="button" class="ab-toggle" aria-pressed="false">Show the photo</button><span>Drawn in dots, like every screen you read this on.</span></figcaption>
  </figure>
</div></section>
<section class="ab-story wrap"><h2 class="ab-h" data-reveal><span>The long version</span></h2>
  <div class="prose">${STORY.map((t, i) => `<p${i === 0 ? ' class="first"' : i === STORY.length - 1 ? ' class="last"' : ''}>${t}</p>`).join('')}</div></section>
<section class="ab-roots dark"><div class="wrap">
  <h2 class="ab-h" data-reveal><span>The short version</span></h2>
  <ol class="ab-rows" data-reveal>${ROOTS.map(([k, v]) => `<li><span class="ab-k">${k}</span><span class="ab-v">${v}</span></li>`).join('')}</ol>
</div></section>
<section class="ab-rules wrap" data-reveal><div class="prose">${md(fs.readFileSync('content/about.md', 'utf8'))}</div>
  <p class="ab-count"><b>${posts.length}</b> notes so far, and one more tomorrow.</p></section>
<section class="ab-shelves wrap"><h2 class="ab-h" data-reveal><span>The six shelves</span></h2>
  <ul class="ab-shelf-list" data-reveal>${CATS.map(c => `<li><a href="archive.html#${slugify(c)}" data-c="${slugify(c)}"><i aria-hidden="true"></i><strong>${c}</strong><span>${SHELF_LINES[c] || ''}</span><em>${counts.find(x => x[0] === c)?.[1] || 0} notes</em></a></li>`).join('')}</ul>
</section>
<section class="ab-end dark"><div class="wrap">
  <p class="ab-end-big" data-reveal><span>If you work in food, in AI, or in the unlikely space where the two meet, I would be glad to hear from you.</span></p>
  <p class="ab-links"><a class="btn" href="https://www.linkedin.com/in/saurabh-kr-singh/">Find me on LinkedIn</a><a class="btn ghost" href="https://vaniboard.pages.dev/">Try Vani Board</a><a class="btn ghost" href="feed.xml">Follow by RSS</a></p>
</div></section>
`;
fs.writeFileSync(`${OUT}/about.html`, page({ title: `About | ${SITE.title}`, desc: 'About Saurabh and The AI Xchange.', root: '', body: about, cls: 'is-about' }));

// Data for the day grids and search
fs.writeFileSync(`${OUT}/assets/posts.js`, 'window.POSTS=' + JSON.stringify(posts.map(p => ({ d: p.date, t: p.title, c: p.catSlug, f: p.file, n: p.day }))) + ';');

// RSS
const abs = u => (SITE.url ? SITE.url.replace(/\/$/, '') + '/' : '') + u;
fs.writeFileSync(`${OUT}/feed.xml`, `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITE.title}</title><link>${abs('')}</link><description>One note on AI, every day.</description>${latest.slice(0, 30).map(p => `<item><title>${esc(p.title)}</title><link>${abs('posts/' + p.file)}</link><guid>${abs('posts/' + p.file)}</guid><pubDate>${new Date(p.date + 'T09:00:00+05:30').toUTCString()}</pubDate><description>${esc(p.subtitle || '')}</description></item>`).join('')}</channel></rss>`);

console.log(`Built ${posts.length} posts into ${OUT}/`);
