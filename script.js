const $ = id => document.getElementById(id);
const book = $('book'), ctl = $('ctl'), toast = $('toast');
let tt;

// Small message at the bottom of the screen
function say(m) {
  toast.textContent = m;
  toast.classList.add('on');
  clearTimeout(tt);
  tt = setTimeout(() => toast.classList.remove('on'), 3200);
}

// Open / close the booklet
function setOpen(o) {
  book.classList.toggle('open', o);
  ctl.textContent = o ? 'Close booklet' : 'Open booklet';
}
$('cover').addEventListener('click', () => setOpen(true));
$('cover').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(true); }
});
ctl.addEventListener('click', () => setOpen(!book.classList.contains('open')));

// Snowman tips his hat and talks
$('snowman').addEventListener('click', e => {
  e.stopPropagation(); // so the booklet doesn't open
  const s = $('csvg'), b = $('bub');
  s.classList.add('tipped');
  b.classList.add('on');
  setTimeout(() => { s.classList.remove('tipped'); b.classList.remove('on'); }, 2600);
});

// Mistletoe
$('mist').addEventListener('click', () => {
  const m = $('mist');
  m.classList.remove('hit');
  void m.offsetWidth; // restarts the animation
  m.classList.add('hit');
  say('Caught under the mistletoe! One hug each, no exceptions.');
});

// Event flow: edit this list to change the schedule
const items = [
  ["10:00", "Jo and Lucci arrival", "Setup time"],
  ["10:30", "Gabe and Jewelle arrival", "Setup time"],
  ["11:00", "Chika + Tiktok Trends", "(My name is..., L-O-V-E, Date with..., Heart Hand)"],
  ["11:45", "UNOOOOO", ""],
  ["12:15", "Lunch", ""],
  ["1:00", "Chika + Tiktok Trends", "(Last touch, 4 besties and their fave, Saucy Questions)"],
  ["1:45", "Monopoly", ""],
  ["2:15", "Jack-en-poy food challenge", "Afternoon snacks"],
  ["3:00", "Exchange gift", ""],
  ["3:45", "Clean up", ""]
];

const flow = $('flow'), prog = $('prog');

function upd() {
  const d = flow.querySelectorAll('[aria-pressed=true]').length;
  prog.textContent = d === 0 ? 'Tap a row to tick it off as the day goes.'
    : d === items.length ? 'Everything ticked. Best picnic ever!'
    : d + ' of ' + items.length + ' done';
  if (d === items.length) say('That’s a wrap. Merry Christmas!');
}

items.forEach(([t, n, s]) => {
  const li = document.createElement('li');
  const b = document.createElement('button');
  b.className = 'row';
  b.setAttribute('aria-pressed', 'false');
  b.innerHTML = '<span class="t">' + t + '</span><span><span class="n">' + n + '</span>' +
    (s ? '<span class="s">' + s + '</span>' : '') + '</span>';
  b.addEventListener('click', () => {
    b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    upd();
  });
  li.appendChild(b);
  flow.appendChild(li);
});
upd();

// Falling snow
const cv = $('snow'), c = cv.getContext('2d');
let W, H;
function rs() { W = cv.width = innerWidth; H = cv.height = innerHeight; }
rs();
addEventListener('resize', rs);

const f = Array.from({ length: 70 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: 1 + Math.random() * 2.4,
  v: .3 + Math.random() * .8,
  d: Math.random() * 6
}));

function tick() {
  c.clearRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,255,255,.75)';
  f.forEach(p => {
    p.y += p.v;
    p.x += Math.sin(p.y / 60 + p.d) * .4;
    if (p.y > H) { p.y = -5; p.x = Math.random() * W; }
    c.beginPath();
    c.arc(p.x, p.y, p.r, 0, 7);
    c.fill();
  });
  requestAnimationFrame(tick);
}
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) tick();