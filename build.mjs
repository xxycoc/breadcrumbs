// Builds the static explainer pages from one shared shell. Run: node build.mjs
import { writeFileSync } from 'node:fs';

const PLAY = 'https://breadcrumbs-joc1.onrender.com/';
const GH = 'https://github.com/ethancheang/hackrift-2026';
const PAGES = [
  ['index.html', 'Explainers'], ['walkthrough.html', 'Walkthrough'], ['protect.html', 'Protect yourself'],
  ['slides.html', 'Slides'], ['map.html', 'How it works'], ['evolution.html', 'How it evolved'],
];
const LOAF = '<svg width="30" height="23" viewBox="0 0 200 150" aria-hidden="true"><path d="M20 80c0-38 36-62 80-62s80 24 80 62c0 10-6 16-14 18v34c0 8-6 12-14 12H48c-8 0-14-4-14-12V98c-8-2-14-8-14-18z" fill="#e9a646" stroke="#7a3f12" stroke-width="8"/><path d="M62 46c8 10 8 22 2 32M100 38c8 12 8 26 0 40M138 46c-8 10-8 22-2 32" stroke="#fff3d6" stroke-width="8" stroke-linecap="round" fill="none"/></svg>';

function page(file, title, desc, css, body) {
  const nav = PAGES.map(([f, l]) => `<a href="${f}"${f === file ? ' aria-current="page"' : ''}>${l}</a>`).join('\n      ');
  const i = PAGES.findIndex(([f]) => f === file);
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  const pager = file === 'index.html' ? '' : `<nav class="next wrap" aria-label="Pages">${prev ? `<a href="${prev[0]}">← ${prev[1]}</a>` : '<span></span>'}${next ? `<a href="${next[0]}">${next[1]} →</a>` : `<a href="${PLAY}">Play Breadcrumbs →</a>`}</nav>`;
  writeFileSync(file, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="cover.png">
<link rel="stylesheet" href="assets/site.css">
${css ? `<style>\n${css}\n</style>` : ''}
</head>
<body>
<nav class="sitenav" aria-label="Site">
  <div class="wrap">
    <a class="brand" href="index.html">${LOAF}<span>Bread<b>crumbs</b></span></a>
    <div class="navlinks">
      ${nav}
    </div>
    <div class="navright"><a href="${GH}">GitHub ↗</a></div>
  </div>
</nav>
${body}
${pager}
<footer class="site">
  <div class="wrap">
    <p>Breadcrumbs for HackRift 2026 at SIT Punggol. Every post leaves a trail.</p>
    <p>Alex is a made-up player. The live game searches only for the person who plays and consents.</p>
  </div>
</footer>
</body>
</html>
`);
}

// ---------- Hub ----------
page('index.html', 'Breadcrumbs Explainers', 'Breadcrumbs: a 3D walk through SIT Punggol where strangers tell you what your public posts give away, then show you how to take it down.', `
.intro{padding:60px 0 36px;display:flex;flex-direction:column;gap:18px}
.intro h1 mark{background:linear-gradient(transparent 60%,rgba(179,38,30,.75) 60%);color:inherit;padding:0 .06em}
.motto{font-size:22px;font-weight:700;color:var(--gold)}
.hero-shot{margin:6px 0 10px}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;padding:10px 0 56px}
.card{--c:var(--gold);position:relative;display:flex;flex-direction:column;gap:10px;padding:28px 26px 22px;background:var(--ink2);border:1px solid var(--line);border-radius:16px;text-decoration:none;transition:transform .15s,border-color .15s;min-width:0}
.card::before{content:"";position:absolute;top:-1px;left:24px;width:110px;height:5px;border-radius:0 0 4px 4px;background:var(--c)}
.card:hover{transform:translateY(-3px);border-color:var(--c)}
.card .k{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--c)}
.card .k::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c)}
.card h2{font-size:28px}
.card p{color:var(--muted);flex:1}
.card .go{display:flex;justify-content:space-between;font-weight:700;padding-top:6px}
.card .go span:last-child{color:var(--c)}
.c1{--c:var(--red2)}.c2{--c:var(--green)}.c3{--c:var(--gold)}.c4{--c:var(--slate)}.c5{--c:#fff}
.card.wide{grid-column:1/-1}
.facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;padding-bottom:56px}
.fact{border-top:2px solid var(--gold);padding-top:10px}
.fact b{display:block;font-size:24px;line-height:1.2;margin-bottom:4px}
.fact span{font-size:15px;color:var(--muted)}
@media(max-width:760px){.cards,.facts{grid-template-columns:minmax(0,1fr)}}`, `
<main class="wrap">
  <section class="intro">
    <p class="kicker">HackRift 2026 · SIT Punggol</p>
    <h1>A stranger knows your birthday. <mark>You posted it.</mark></h1>
    <p class="lede">Breadcrumbs is a 3D walk through the SIT Punggol campus. Strangers walk up and say things they learned from your public posts. At the end, a receipt shows where each one came from and how to take it down.</p>
    <p class="motto">Every post leaves a trail.</p>
    <div class="trail"><i></i><i></i><i></i><i></i><i></i><i></i></div>
    <div class="btns"><a class="btn p" href="${PLAY}">Play it now</a><a class="btn s" href="protect.html">Protect yourself in 10 minutes</a></div>
    <figure class="hero-shot"><div class="shot"><img src="encounter.jpg" alt="A stranger outside SIT W3 says: Alex, fourteen March your birthday right?"></div><figcaption>Works best on a laptop. The first load can take 30 seconds while the server wakes up.</figcaption></figure>
  </section>

  <nav class="cards" aria-label="Explainers">
    <a class="card c1" href="walkthrough.html"><span class="k">Start here</span><h2>Walk with Alex</h2><p>Follow one player from typing a name to the final receipt: three strangers, three things Alex posted, and the source behind each one.</p><span class="go"><span>Open the walkthrough</span><span>→</span></span></a>
    <a class="card c2" href="protect.html"><span class="k">Do this today</span><h2>Protect yourself</h2><p>Seven checks that take about ten minutes. Start with what shows where you are and when. Includes what to do if a caller knows too much.</p><span class="go"><span>Open the checklist</span><span>→</span></span></a>
    <a class="card c3" href="slides.html"><span class="k">The talk</span><h2>Slide deck</h2><p>The pitch in 13 slides: why harmless posts add up, what the game does, how the AI fits in, and why it can run beyond a hackathon.</p><span class="go"><span>Open the deck</span><span>→</span></span></a>
    <a class="card c4" href="map.html"><span class="k">Under the hood</span><h2>How it works</h2><p>Five steps from your name to the receipt: consent, public search, AI checks, the walk and the harm ranking. What each step uses and what it keeps.</p><span class="go"><span>Open the map</span><span>→</span></span></a>
    <a class="card c5 wide" href="evolution.html"><span class="k">Build log</span><h2>How it evolved</h2><p>Four days from first commit to launch: Footprint became Breadcrumbs, a fictional profile became a live self-search, and the campus grew to include Punggol Coast next door.</p><span class="go"><span>Read how it evolved</span><span>→</span></span></a>
  </nav>

  <section class="facts" aria-label="Key facts">
    <div class="fact"><b>S$913M</b><span>lost to scams in Singapore in 2025, across 37,308 cases. Source: Singapore Police Force.</span></div>
    <div class="fact"><b>Yourself only</b><span>The search runs on your own name, after you consent. Every find shows its source.</span></div>
    <div class="fact"><b>Nothing kept</b><span>The session lives in server memory and is discarded when your walk ends.</span></div>
  </section>
</main>`);

// ---------- Walkthrough ----------
const STEPS = [
  ['1', 'Type a name and agree', 'The start screen asks for a first and last name and a consent tick. The search covers that person only, and Breadcrumbs asks again before anything is voiced.', 'plaza.jpg', 'The SIT Punggol plaza behind the start screen.'],
  ['2', 'The search runs while you walk', 'Exa looks for public pages that mention the name. An AI model checks which pages are really about this person and pulls out one fact from each, keeping the link. If a page might be someone else with the same name, a stranger asks you: "Yes, that\'s me" or "No, not me".', 'luckin.jpg', 'Walk past Playmade and Luckin at Punggol Coast while the search runs.'],
  ['3', 'Strangers walk up', 'Each stranger says one thing the search found, in a Singaporean voice. The mildest comes first and the worst comes last, so the walk builds.', 'encounter.jpg', 'Outside SIT W3: "Alex, fourteen March your birthday right?"'],
  ['4', 'Read the receipt', 'The receipt ranks every find by how much harm a stranger could do with it, from 1 to 10. Each one shows where it was found and exactly how to remove it. Then you choose: keep it public or change it.', 'debrief.jpg', 'Alex\'s receipt: block number first, then the morning run.'],
];
page('walkthrough.html', 'Walk with Alex', 'Follow one player through Breadcrumbs, from typing a name to the final receipt.', `
.step{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:28px;align-items:center;padding:36px 0;border-top:1px solid var(--line)}
.num{width:38px;height:38px;border-radius:50%;background:var(--gold);color:var(--ink);font-weight:900;display:grid;place-items:center;margin-bottom:12px}
.step p{color:#dfe6ec;margin-top:8px}
.said{display:grid;gap:14px;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:18px}
.card{background:var(--paper);color:var(--ink);border-radius:14px;padding:18px;border-left:8px solid var(--red)}
.card .q{font-weight:700;font-size:18px}
.card .src{margin-top:8px;font-size:14px;color:#6b4a3f}
.card .fix{margin-top:10px;font-size:15px;padding-top:10px;border-top:1px dashed #d8c9b3}
.card .fix b{color:#2e7d5b}
.harm{display:inline-block;background:var(--red);color:#fff;font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;margin-bottom:8px}
@media(max-width:760px){.step,.said{grid-template-columns:minmax(0,1fr)}}`, `
<main class="wrap">
  <header class="page-head">
    <p class="kicker">Walkthrough</p>
    <h1>Walk with <b>Alex.</b></h1>
    <p class="lede">Alex is a made-up player. Here is what happens from the moment they type their name to the moment they decide what to hide.</p>
  </header>
  ${STEPS.map(([n, h, p, img, cap]) => `<section class="step"><div><div class="num">${n}</div><h2>${h}</h2><p>${p}</p></div><figure><div class="shot"><img src="${img}" alt="${cap}" loading="lazy"></div><figcaption>${cap}</figcaption></figure></section>`).join('\n  ')}
  <section class="block">
    <h2>What the strangers <em>said</em></h2>
    <p class="muted">Three things Alex posted without a second thought.</p>
    <div class="said">
      <div class="card"><span class="harm">Harm 7 / 10</span><div class="q">"Happy birthday! 14 March, right?"</div><div class="src">Found on: Facebook public About section</div><div class="fix"><b>Fix:</b> set your birthday to Only me, or hide the year.</div></div>
      <div class="card"><span class="harm">Harm 8 / 10</span><div class="q">"You run along Punggol Waterway at 6:30, right?"</div><div class="src">Found on: public running app activities</div><div class="fix"><b>Fix:</b> make activities followers-only and hide where routes start and end.</div></div>
      <div class="card"><span class="harm">Harm 9 / 10</span><div class="q">"You stay near Blk 123 Sengkang, right?"</div><div class="src">Found on: an Instagram story showing the block number</div><div class="fix"><b>Fix:</b> crop block numbers out and remove them from public highlights.</div></div>
    </div>
    <p class="lede" style="margin-top:22px">Alone, each is harmless. Together, a stranger knows where Alex lives, when Alex is alone outside, and what to say to sound like a friend.</p>
  </section>
</main>`);

// ---------- Protect ----------
const CHECKS = [
  ['Search your own name', 'in quotes, with your school or workplace. See what a stranger sees first.'],
  ['Hide your birthday and phone number', 'on Facebook, Instagram and LinkedIn. Scammers use them to sound like someone who knows you.'],
  ['Turn on privacy zones', 'in running and cycling apps, so your routes do not start at your door.'],
  ['Check photos before you post.', 'Block numbers, school name tags, car plates and boarding passes give away a lot.'],
  ['Post locations after you leave.', 'Share the café once you are gone, not while you are still there.'],
  ['Review old posts and highlights.', 'Archive what no longer needs to be public.'],
  ['If someone knows too much, pause.', 'Hang up and call back on a number you look up yourself. Check with the ScamShield app or call the Anti-Scam Helpline at 1799.'],
];
page('protect.html', 'Protect Yourself', 'Seven checks that take about ten minutes to shrink what a stranger can learn about you.', `
.check{list-style:none;padding:0;display:grid;gap:12px;counter-reset:c}
.check li{display:flex;gap:14px;align-items:flex-start;background:var(--ink2);padding:16px 18px;border-radius:14px}
.check input{flex:0 0 22px;width:22px;height:22px;margin-top:3px;accent-color:#f2a93b}
.check label{cursor:pointer}
.check b{color:#fff}
.done{color:var(--green);font-weight:700}`, `
<main class="wrap narrow">
  <header class="page-head">
    <p class="kicker">Do this today</p>
    <h1>Lock it down in <b>10 minutes.</b></h1>
    <p class="lede">You do not need to delete everything. Start with what shows where you are and when you are there. Tick them off as you go.</p>
  </header>
  <ul class="check">
    ${CHECKS.map(([b, t], i) => `<li><input type="checkbox" id="c${i}"><label for="c${i}"><b>${b}</b> ${t}</label></li>`).join('\n    ')}
  </ul>
  <p class="done" id="done" hidden style="margin-top:18px">All seven done. Your trail is a lot shorter now.</p>
  <section class="block" style="margin-top:36px">
    <h2>Then see what is <em>left</em></h2>
    <p>Play Breadcrumbs with your own name to see what a stranger can still find, and where it comes from.</p>
    <div class="btns"><a class="btn p" href="${PLAY}">Play Breadcrumbs</a></div>
  </section>
</main>
<script>
const boxes=[...document.querySelectorAll('.check input')],done=document.getElementById('done');
const save=()=>{try{localStorage.setItem('bc-checks',JSON.stringify(boxes.map(b=>b.checked)))}catch{}done.hidden=!boxes.every(b=>b.checked)};
try{JSON.parse(localStorage.getItem('bc-checks')||'[]').forEach((v,i)=>{if(boxes[i])boxes[i].checked=v})}catch{}
boxes.forEach(b=>b.addEventListener('change',save));done.hidden=!boxes.every(b=>b.checked);
</script>`);

// ---------- Slides ----------
page('slides.html', 'Breadcrumbs Slides', 'The Breadcrumbs pitch in 13 slides.', `
.deck{position:relative;background:#000;border-radius:14px;overflow:hidden;border:1px solid var(--line)}
.deck img{width:100%;aspect-ratio:16/9;object-fit:contain}
.ctl{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px}
.ctl button{background:var(--ink3);color:#fff;border:0;border-radius:10px;padding:12px 18px;font:700 16px "Segoe UI",sans-serif;cursor:pointer}
.ctl button:disabled{opacity:.35;cursor:default}
.thumbs{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin-top:22px}
.thumbs button{padding:0;border:2px solid transparent;border-radius:8px;overflow:hidden;background:none;cursor:pointer}
.thumbs button[aria-current]{border-color:var(--gold)}`, `
<main class="wrap">
  <header class="page-head">
    <p class="kicker">The talk</p>
    <h1>The <b>slide deck.</b></h1>
    <p class="lede">Use the arrows, swipe, or the arrow keys.</p>
  </header>
  <div class="deck" id="deck"><img id="slide" src="slides/s1.jpg" alt="Slide 1 of 13"></div>
  <div class="ctl"><button id="prev">← Back</button><span id="count" class="muted">1 / 13</span><button id="nextb">Next →</button></div>
  <div class="thumbs" id="thumbs">${Array.from({ length: 13 }, (_, i) => `<button data-i="${i}" aria-label="Slide ${i + 1}"><img src="slides/s${i + 1}.jpg" alt="" loading="lazy"></button>`).join('')}</div>
</main>
<script>
const N=13,img=document.getElementById('slide'),count=document.getElementById('count'),prev=document.getElementById('prev'),next=document.getElementById('nextb'),th=[...document.querySelectorAll('#thumbs button')];
let i=Math.min(N-1,Math.max(0,(parseInt(location.hash.slice(1))||1)-1));
function show(n){i=Math.min(N-1,Math.max(0,n));img.src='slides/s'+(i+1)+'.jpg';img.alt='Slide '+(i+1)+' of '+N;count.textContent=(i+1)+' / '+N;prev.disabled=i===0;next.disabled=i===N-1;th.forEach((b,k)=>b.toggleAttribute('aria-current',k===i));history.replaceState(null,'','#'+(i+1));}
prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);th.forEach(b=>b.onclick=()=>show(+b.dataset.i));
addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1);});
let x0=null;const d=document.getElementById('deck');d.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});d.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)show(i+(dx<0?1:-1));x0=null;});
show(i);
</script>`);

// ---------- Map ----------
const FLOW = [
  ['Consent', 'You type your name and tick consent.', 'Nothing is searched until you agree. The search covers you only.', 'var(--gold)'],
  ['Public search', 'Exa searches public web pages for your name.', 'Only public pages. Each result keeps its link.', 'var(--slate)'],
  ['AI checks', 'Gemma, an open model run by Adaption, reads each page.', 'It decides whether the page is really about you and pulls out one fact. If unsure, a stranger asks you yes or no.', 'var(--slate)'],
  ['The walk', 'Strangers on the campus say each fact out loud.', 'Voices come from ElevenLabs through the server, so no key reaches your browser. The worst fact comes last.', 'var(--red2)'],
  ['Receipt', 'Every fact is ranked by harm from 1 to 10.', 'Each shows its source and the steps to remove it. You choose keep or change. The session is then discarded.', 'var(--green)'],
];
page('map.html', 'How Breadcrumbs Works', 'Five steps from your name to the receipt: consent, public search, AI checks, the walk and the harm ranking.', `
.flow{list-style:none;padding:0;display:grid;gap:0;margin-top:10px}
.flow li{display:grid;grid-template-columns:52px minmax(0,1fr);gap:16px;position:relative;padding-bottom:26px}
.flow li:not(:last-child)::after{content:"";position:absolute;left:25px;top:52px;bottom:0;width:2px;background:var(--line)}
.dot{width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:var(--ink);font-size:20px}
.flow h3{margin-top:12px}
.flow .what{margin-top:4px}
.flow .rule{color:var(--muted);font-size:15px;margin-top:4px}`, `
<main class="wrap narrow">
  <header class="page-head">
    <p class="kicker">Under the hood</p>
    <h1>From your name to <b>the receipt.</b></h1>
    <p class="lede">Five steps. Code handles the rules. AI reads the pages. You decide what to change.</p>
  </header>
  <ol class="flow">
    ${FLOW.map(([h, w, r, c], i) => `<li><div class="dot" style="background:${c}">${i + 1}</div><div><h3>${h}</h3><p class="what">${w}</p><p class="rule">${r}</p></div></li>`).join('\n    ')}
  </ol>
  <section class="block">
    <h2>Built to <b>run</b></h2>
    <div class="grid2">
      <div class="tile"><b>Cheap per run</b>A few search calls, a small open model and short voice lines. Runs in any browser, nothing to install.</div>
      <div class="tile"><b>Safe by design</b>Consent first, yourself only, sources shown, nothing stored after your walk.</div>
      <div class="tile"><b>Three.js campus</b>SIT Punggol W3 and W5 with themed rooms on every floor, plus Punggol Coast Mall, the MRT, Playmade and Luckin.</div>
      <div class="tile"><b>Open source</b>The game, server and tests are on <a href="${GH}">GitHub</a>.</div>
    </div>
  </section>
</main>`);

// ---------- Evolution ----------
const LOG = [
  ['7 Dec', 'Footprint, the first prototype', 'A walkable campus where strangers repeat what a fictional profile posted, with a scored debrief at the end.'],
  ['8 Dec', 'SIT Campus Heart', 'A real campus layout with an animated crowd, lifts, bridges and the library. The debrief became cards ranked by harm, and an exposure meter appeared while you walk.'],
  ['9 Dec', 'Real search, real floor plan', 'Exa search and page checks for live, source-backed findings. A second map followed the full SIT Punggol floor plan.'],
  ['10 Dec', 'Breadcrumbs ships', 'Live self-search connected to the campus game. Themed classrooms, labs and lounges, plus Punggol Coast Mall, the MRT, Playmade and Luckin. Renamed Breadcrumbs and opened to every Singaporean, not just students.'],
];
page('evolution.html', 'How Breadcrumbs Evolved', 'How Breadcrumbs changed during HackRift 2026.', `
.log{list-style:none;padding:0;display:grid;gap:16px}
.log li{display:grid;grid-template-columns:90px minmax(0,1fr);gap:18px;background:var(--ink2);border-radius:14px;padding:18px}
.log time{font-weight:800;color:var(--gold)}
.log p{color:#dfe6ec;margin-top:4px}
@media(max-width:520px){.log li{grid-template-columns:minmax(0,1fr);gap:4px}}`, `
<main class="wrap narrow">
  <header class="page-head">
    <p class="kicker">Build log</p>
    <h1>How it <b>evolved.</b></h1>
    <p class="lede">Four days at HackRift 2026, from the first commit to a campus you can walk.</p>
  </header>
  <ol class="log">
    ${LOG.map(([d, h, p]) => `<li><time>${d}</time><div><h3>${h}</h3><p>${p}</p></div></li>`).join('\n    ')}
  </ol>
</main>`);
console.log('built', PAGES.length, 'pages');
