const SONGS = [
  "Honey in the Rock",
  "Survivor",
  "Deep Cries Out",
  "What a God",
  "Leave Me Astounded",
  "Through It All",
  "King of Kings",
  "One Desire",
  "Akin Ngang Nalalaman",
  "Ang Lahat ay Magsasaya",
  "Sumigaw sa Galak",
  "May Galak",
  "Diyos Ka sa Amin",
  "Jesus Over Everything",
  "Perfect Love",
  "I Will Follow",
  "Prophesy",
  "Oceans (Where Feet May Fail)",
  "Faith",
  "You Are Good",
  "Make Room",
  "Worthy of It All",
  "Gratitude",
  "Great Are You Lord",
  "Firm Foundation (He Won't)",
  "Way Maker",
  "I Surrender",
  "Open the Eyes of My Heart",
  "Unending Love",
  "This Is Our Time",
  "Joy",
  "Dance",
  "Victory in Jesus",
  "Give Me Faith",
  "The Anthem",
  "One Thing Remains",
  "From the Inside Out",
  "How Great Is Our God",
  "Jesus at the Center",
  "Victor's Crown",
  "Break Every Chain",
  "In Christ Alone",
  "Your Grace Is Enough",
  "Till I See You",
  "Cornerstone",
  "Salamat Panginoon",
  "Came to My Rescue",
  "Thank God I'm Free",
  "Pag-ibig Mo Ang Tangi Kong Kalakasan",
  "Forever"
];

const INFO = [
  ["Brooke Ligertwood, Brandon Lake", "2022", "Seven"],
  ["Zach Williams", "2017", "Chain Breaker"],
  ["Bethel Music", "2011", "Be Lifted High"],
  ["SEU Worship", "2024", "Move of God"],
  ["Planetshakers", "2014", "Endless Praise"],
  ["Hillsong UNITED", "2002", "Blessed"],
  ["Hillsong Worship", "2019", "Awake"],
  ["Hillsong Worship", "2002", "Blessed"],
  ["Holy Spirit Worship", "2025", "Hymnaryo: Sa Lahat ng Panahon"],
  ["Malayang Pilipino", "2012", "Bagong Awit"],
  ["Musikatha", "1997", "Banal Mong Tahanan"],
  ["Musikatha", "1997", "Banal Mong Tahanan"],
  ["Hope Filipino Worship", "2020", "Diyos Ka Sa Amin"],
  ["Planetboom", "2019", "Jesus Over Everything"],
  ["Planetshakers", "2015", "Let’s Go"],
  ["Chris Tomlin", "2010", "And If Our God Is For Us"],
  ["Planetshakers", "2017", "Legacy"],
  ["Hillsong UNITED", "2013", "Zion"],
  ["Hillsong Worship", "2000", "For This Cause"],
  ["Israel Houghton & New Breed", "2001", "New Season"],
  ["Community Music", "2018", "Make Room"],
  ["CeCe Winans", "2021", "Believe For It"],
  ["Brandon Lake", "2020", "House of Miracles"],
  ["All Sons & Daughters", "2012", "Live"],
  ["Cody Carnes", "2021", "Firm Foundation (He Won't)"],
  ["Leeland", "2020", "Way Maker"],
  ["Hillsong Worship", "2012", "Cornerstone"],
  ["Paul Baloche", "2000", "Open the Eyes of My Heart"],
  ["Hillsong Worship", "2011", "God Is Able"],
  ["Planetshakers", "2014", "This Is Our Time"],
  ["Planetshakers", "2014", "This Is Our Time"],
  ["Planetshakers", "2014", "Endless Praise"],
  ["Keith & Kristyn Getty", "2025", "Sing! Songs of the Bible"],
  ["Elevation Worship", "2010", "Kingdom Come"],
  ["Planetshakers", "2013", "Limitless"],
  ["Jesus Culture", "2010", "Come Away"],
  ["Hillsong UNITED", "2006", "United We Stand"],
  ["Chris Tomlin", "2004", "Arriving"],
  ["Israel & New Breed", "2012", "Jesus at the Center"],
  ["Darlene Zschech", "2013", "Revealing Jesus"],
  ["Tasha Cobbs", "2013", "Grace"],
  ["Keith Getty & Stuart Townend", "2001", "New Irish Hymns"],
  ["Chris Tomlin", "2004", "Arriving"],
  ["Hillsong UNITED", "2005", "Look to You"],
  ["Hillsong Worship", "2012", "Cornerstone"],
  ["Musikatha", "2011", "Pambansang Wagas"],
  ["Hillsong UNITED", "2005", "Look to You"],
  ["Elevation Rhythm", "2026", "THANK GOD I’M FREE"],
  ["Power Praise", "2000", "Pag-ibig Mo Ang Tangi Kong Kalakasan"],
  ["Chris Tomlin", "2001", "The Noise We Make"]
];

const $ = id => document.getElementById(id), x = $('c').getContext('2d');
let img, pick = -1, claims = {}, db, uid, owner = false, busy = false, availOnly = false;

const W = 935, H = 1288;
const THEMES = [
  { name: 'Yellow', accent: '#F4E07A', dark: '#7d7440', strip: ['#B3A6F0', '#F4E07A'] },
  { name: 'Teal',   accent: '#80D8D0', dark: '#3f7772', strip: ['#B3A6F0', '#80D8D0'] },
  { name: 'Lime',   accent: '#D2EE6C', dark: '#6b7a2e', strip: ['#8FD3A8', '#D2EE6C'] },
  { name: 'Red',    accent: '#FF7A7A', dark: '#8a3b3f', strip: ['#F6B7A8', '#E5484D'] },
  { name: 'Purple', accent: '#A99BDD', dark: '#5f5388', strip: ['#A89AE0', '#8A63D2'] }
];
let theme = 0, tex, panX = 0, panY = 0;
const LOGO = new Image();
LOGO.onload = () => draw();
LOGO.src = 'data:image/png;base64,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';

function texture() {
  if (tex) return tex;
  tex = document.createElement('canvas');
  tex.width = W; tex.height = H;
  const t = tex.getContext('2d'), d = t.createImageData(W, H);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = Math.random() * 255;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = Math.random() * 26;
  }
  t.putImageData(d, 0, 0);
  t.strokeStyle = 'rgba(255,255,255,0.07)';
  for (let i = 0; i < 70; i++) {
    t.lineWidth = Math.random() * 1.6 + 0.4;
    t.beginPath();
    const px = Math.random() * W, py = Math.random() * H, a = Math.random() * 6.28, l = 30 + Math.random() * 160;
    t.moveTo(px, py);
    t.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l);
    t.stroke();
  }
  return tex;
}

// split text into at most `max` lines that fit `width`
function wrap(text, width, max) {
  const fits = t => x.measureText(t).width <= width;
  if (fits(text) || max < 2) return [text];
  const words = text.split(' ');
  let best = null, bestW = Infinity;
  for (let i = 1; i < words.length; i++) {
    const l1 = words.slice(0, i).join(' '), l2 = words.slice(i).join(' ');
    const w = Math.max(x.measureText(l1).width, x.measureText(l2).width);
    if (w < bestW) { bestW = w; best = [l1, l2]; }
  }
  return best || [text];
}

function draw() {
  const th = THEMES[theme];
  x.clearRect(0, 0, W, H);
  x.textAlign = 'left';
  x.textBaseline = 'alphabetic';
  x.fillStyle = '#050505';
  x.fillRect(0, 0, W, H);
  x.drawImage(texture(), 0, 0);

  // right strip
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, th.strip[0]); g.addColorStop(1, th.strip[1]);
  x.fillStyle = g;
  x.beginPath();
  x.moveTo(795, 0); x.lineTo(W, 0); x.lineTo(W, H); x.lineTo(820, H); x.lineTo(820, 545); x.lineTo(795, 520);
  x.closePath(); x.fill();
  x.globalAlpha = 0.5; x.drawImage(texture(), 0, 0); x.globalAlpha = 1;

  x.fillStyle = '#000';
   // THROUGH IT ALL in Montserrat, sized to fit the strip
  x.font = '800 100px Montserrat, sans-serif';
  const capRatio = (x.measureText('H').actualBoundingBoxAscent || 70) / 100;
  let ts2 = Math.min(64, 36 / capRatio);
  const chars = 'THROUGH IT ALL'.split('');
  let natural;
  do {
    x.font = `800 ${ts2}px Montserrat, sans-serif`;
    natural = chars.reduce((n, c) => n + x.measureText(c).width, 0);
  } while (natural > 465 && (ts2 -= 1) > 20);
  const gap = Math.max(0, Math.min(14, (465 - natural) / (chars.length - 1)));
  x.save();
  x.translate(852, 100); x.rotate(Math.PI / 2);
  let px = 0;
  chars.forEach(c => { x.fillText(c, px, 0); px += x.measureText(c).width + gap; });
  x.restore();
  x.save();
  x.translate(822, 100); x.rotate(Math.PI / 2);
  x.font = 'italic 400 28px Montserrat, sans-serif';
  x.fillText('ISAIAH 43:2', 0, 0);
  x.restore();
  if (LOGO.naturalWidth) {
    x.save();
    x.translate(868, 48); x.rotate(Math.PI / 2);
    x.drawImage(LOGO, -29, -29, 58, 58);
    x.restore();
  }
  x.save();
  x.translate(887, 668); x.rotate(Math.PI / 2);
  x.font = '300 26px Montserrat, sans-serif';
  x.fillText('2026 YEAR END FELLOWSHIP', 0, 0);
  x.restore();
  x.textAlign = 'center';
  x.font = '700 94px "Barlow Condensed", sans-serif'; // <-- Track No. goes here
  x.fillText(pick < 0 ? '00' : String(pick + 1).padStart(2, '0'), 877, 1225);
  x.font = '400 19px Montserrat, sans-serif';
  x.fillText('TRACK NO.', 877, 1266);
  x.textAlign = 'left';

  // photo
  x.save();
  x.beginPath(); x.arc(374, 350, 275, 0, 7); x.clip();
  x.fillStyle = '#fdfdfd'; x.fillRect(99, 75, 550, 550);
  if (img) {
    const s = 550 / Math.min(img.width, img.height) * $('zoom').value;
    const mx = Math.max(0, img.width * s / 2 - 275) + 160, my = Math.max(0, img.height * s / 2 - 275) + 160;
    panX = Math.max(-mx, Math.min(mx, panX)); panY = Math.max(-my, Math.min(my, panY));
    x.drawImage(img, 374 + panX - img.width * s / 2, 350 + panY - img.height * s / 2, img.width * s, img.height * s);
  } else {
    x.fillStyle = '#8a8b99';
    x.beginPath(); x.arc(374, 298, 132, 0, 7); x.fill();
    x.beginPath(); x.ellipse(374, 690, 250, 240, 0, 0, 7); x.fill();
  }
  x.restore();
  x.strokeStyle = '#d8d8d8'; x.lineWidth = 4; x.setLineDash([16, 8]);
  x.beginPath(); x.arc(374, 350, 273, 0, 7); x.stroke();
  x.setLineDash([]);

  // song title
  const title = pick < 0 ? 'Pick Your Song' : SONGS[pick];
  let ts = 150, lines;
  for (; ts > 50; ts -= 4) {
    x.font = `700 ${ts}px "Barlow Condensed", sans-serif`;
    if (x.measureText(title).width <= 735 && ts <= 150) { lines = [title]; if (ts >= 100 || !title.includes(' ')) break; }
    const two = wrap(title, 735, 2);
    if (two.length <= 2 && two.every(l => x.measureText(l).width <= 735)) { lines = two; break; }
  }
  x.fillStyle = th.accent;
  lines.forEach((l, i) => x.fillText(l, 32, 985 - (lines.length - 1 - i) * ts * 1.06));

  // name
  x.fillStyle = '#fff';
  x.font = '800 46px Unbounded, sans-serif';
  x.fillText($('name').value.trim() || 'Name', 32, 1068, 740);


  // divider and details
  x.fillStyle = th.dark; x.fillRect(25, 1093, 720, 4);
  x.fillStyle = th.accent;
  x.font = '700 29px Montserrat, sans-serif';
  x.fillText('ARTIST', 27, 1150);
  x.textAlign = 'center';
  x.fillText('ALBUM', 447, 1150);
  x.fillText('YEAR', 681, 1150);
  x.textAlign = 'left';
  x.fillStyle = '#fff';
  const info = pick < 0 ? ['', '', ''] : INFO[pick];
  const detail = (text, width) => {
    let size = 37, lines;
    do {
      x.font = `400 ${size}px "Barlow Condensed", sans-serif`;
      lines = wrap(text, width, 2);
    } while (lines.some(l => x.measureText(l).width > width) && (size -= 1) > 22);
    return lines;
  };
  const artistLines = detail(info[0].toUpperCase(), 330), artistFont = x.font;
  artistLines.forEach((l, i) => x.fillText(l, 27, 1203 + i * 45));
  x.textAlign = 'center';
  const albumLines = detail(info[2].toUpperCase(), 250);
  albumLines.forEach((l, i) => x.fillText(l, 447, 1203 + i * 45));
  x.font = '400 40px "Barlow Condensed", sans-serif';
  x.fillText(info[1], 681, 1203);
  x.textAlign = 'left';
}

function buildColors() {
  const box = $('colors');
  box.replaceChildren(...THEMES.map((t, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = t.name;
    b.setAttribute('aria-label', t.name);
    b.className = 'swatch' + (i === theme ? ' on' : '');
    b.style.background = t.accent;
    b.onclick = () => { theme = i; buildColors(); draw(); };
    return b;
  }));
}

function list() {
  const q = ($('search').value || '').trim().toLowerCase();
  const rows = [];
  SONGS.forEach((s, i) => {
    const c = claims[i], mine = c && c.uid === uid;
    if (availOnly && c && !mine) return;
    if (q && !(s.toLowerCase().includes(q) || INFO[i][0].toLowerCase().includes(q))) return;

    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'song-row' + (i === pick ? ' on' : '');
    b.disabled = busy || (!!c && !mine && !owner);
    b.setAttribute('role', 'listitem');

    const meta = document.createElement('div');
    meta.className = 'song-meta';
    const title = document.createElement('span');
    title.className = 'song-title';
    title.textContent = s;
    const sub = document.createElement('span');
    sub.className = 'song-sub';
    sub.textContent = INFO[i][0] + ' • ' + INFO[i][1];
    meta.append(title, sub);

    const badge = document.createElement('span');
    badge.className = 'badge' + (c && !mine ? ' taken' : '');
    badge.textContent = c ? (mine ? 'Yours' : c.name) : 'Available';

    b.append(meta, badge);
    b.onclick = () => choose(i);
    rows.push(b);
  });

  if (!rows.length) {
    const empty = document.createElement('p');
    empty.className = 'empty-msg';
    empty.textContent = 'No songs match your filter.';
    $('list').replaceChildren(empty);
  } else {
    $('list').replaceChildren(...rows);
  }
}

$('search').oninput = list;
$('filterAvail').onclick = () => {
  availOnly = !availOnly;
  $('filterAvail').classList.toggle('on', availOnly);
  $('filterAvail').setAttribute('aria-pressed', String(availOnly));
  list();
};

const say = t => $('status').textContent = t;

async function choose(i) {
  if (!db) { pick = i; draw(); list(); return; }
  const ref = db.doc('songs/s' + i), c = claims[i];
  if (c && c.uid !== uid) {
    if (owner) {
      const b = $('status');
      b.textContent = 'Free this song from ' + c.name + '? ';
      const y = document.createElement('button');
      y.textContent = 'Yes, free it';
      y.onclick = () => ref.delete().then(() => say('Song freed.')).catch(() => say('Could not free it.'));
      b.append(y);
    }
    return;
  }
  const name = $('name').value.trim();
  if (!name) { say('Type your name first.'); $('name').focus(); return; }
  busy = true;
  list();
  try {
    const l = await ref.acquire({ holder: uid, ttlMs: 5000 });
    const now = l.acquired && await ref.get();
    if (!l.acquired || (now.exists && now.data().uid !== uid)) say('Someone just took that song. Pick another.');
    else {
      await ref.set({ uid, name });
      for (const k in claims) if (+k !== i && claims[k].uid === uid) await db.doc('songs/s' + k).delete();
      pick = i;
      say('“' + SONGS[i] + '” is yours!');
    }
  } catch (e) {
    say('Could not save your pick. Please try again.');
  }
  busy = false;
  draw();
  list();
}

$('name').oninput = $('zoom').oninput = draw;

// drag the photo to reposition it
(() => {
  const cv = $('c');
  let last = null;
  const at = e => { const r = cv.getBoundingClientRect(), k = W / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k, k]; };
  cv.addEventListener('pointerdown', e => {
    if (!img) return;
    const [px, py] = at(e);
    if (Math.hypot(px - 374, py - 350) > 340) return;
    last = [e.clientX, e.clientY];
    cv.setPointerCapture(e.pointerId);
    cv.style.cursor = 'grabbing';
  });
  cv.addEventListener('pointermove', e => {
    if (!last) return;
    const k = at(e)[2];
    panX += (e.clientX - last[0]) * k;
    panY += (e.clientY - last[1]) * k;
    last = [e.clientX, e.clientY];
    draw();
  });
  const stop = () => { last = null; if (img) cv.style.cursor = 'grab'; };
  cv.addEventListener('pointerup', stop);
  cv.addEventListener('pointercancel', stop);
})();
$('file').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const im = new Image();
  im.onload = () => { img = im; panX = panY = 0; $('c').style.touchAction = 'none'; $('c').style.cursor = 'grab'; draw(); };
  im.onerror = () => say('That picture could not be opened. Try a JPG or PNG.');
  im.src = URL.createObjectURL(f);
};

list();
draw();
Promise.all([
  '700 80px "Barlow Condensed"',
  '400 40px "Barlow Condensed"',
  '800 46px Unbounded',
  '300 54px Montserrat',
  '700 29px Montserrat',
  '800 40px Montserrat',
  'italic 400 34px Montserrat'
].map(f => document.fonts.load(f))).then(draw, draw);

buildColors();
setTimeout(() => $('load').hidden = true, 3000);


// Show banner only in Messenger / Facebook / Instagram in-app browsers
if (/FBAN|FBAV|Instagram|Messenger/i.test(navigator.userAgent)) {
  const warn = $('browserWarn');
  if (warn) {
    warn.hidden = false;
    $('dismissWarn').onclick = () => { warn.hidden = true; };
  }
}


function step(g) {
  $('outfit').hidden = true;
  $('ask').hidden = g !== null;
  $('idpart').hidden = g !== true;
  $('bye').hidden = g !== false;
}

$('back1').onclick = $('back2').onclick = () => step(null);

async function rsvp(going) {
  const name = $('name').value.trim();
  if (!name) { $('rsvp').textContent = 'Type your name first.'; $('name').focus(); return; }
  step(going);
  draw();
  if (!db) { $('rsvp').textContent = 'Preview mode: your RSVP is not being counted.'; return; }
  try {
    await db.doc('rsvp/' + uid).set({ name, going });
    $('rsvp').textContent = 'Your answer is saved.';
    if (!going) { pick = -1; for (const k in claims) if (claims[k].uid === uid) delete claims[k]; draw(); list(); }
  } catch (e) {
    $('rsvp').textContent = 'Your RSVP was not saved. Please try again.';
  }
}

$('yes').onclick = () => rsvp(true);
$('no').onclick = () => rsvp(false);

function watchRsvp() {
  let first = true;
  db.collection('rsvp').onSnapshot(q => {
    const all = q.docs.map(d => ({ id: d.id, ...d.data() })), go = all.filter(r => r.going), me = all.find(r => r.id === uid);
    $('yes').className = me && me.going ? 'on' : '';
    $('no').className = me && !me.going ? 'on' : '';
    $('rsvp').textContent = 'Attending so far: ' + go.length;
    if (first && me) {
      first = false;
      if (!$('name').value) $('name').value = me.name;
      step(me.going);
      draw();
    }
  }, () => $('rsvp').textContent = 'Could not load the headcount. Please reload.');
}

(async () => {
  const use = n => window.claude ? window.claude.use(n) : Promise.resolve(null);
  const ALBUMS = [
  ['Victory', 'Bethel Music', '#111111', '#EDEBE6', '#9C6B30'],
  ['Blessed', 'Hillsong Worship', '#23276B', '#A8246E', '#E5A93C'],
  ['CAN YOU IMAGINE?', 'Elevation Worship', '#0B0B0D', '#F28C28', '#5A6B2F'],
  ['Himnaryo: Sa Lahat ng Panahon, Vol. 2', 'Holy Spirit', '#E0736B', '#F2C25B', '#35688C'],
  ['Let’s Go!', 'Planetshakers', '#4326D9', '#9B8CF0', '#F5F3FF'],
  ['Move Your Heart', 'Maverick City Music', '#1F5C3A', '#4F9A6A', '#B7DCC0'],
  ['Endless Praise', 'Charity Gayle', '#B0603F', '#BDB8B2', '#3A2A24'],
  ['Banal Mong Tahanan', 'Musikatha', '#C8202F', '#F4D03F', '#1F1F6B'],
  ['Diyos Ka Sa Amin', 'Hope Filipino Worship', '#0A0A0A', '#8C8C8C', '#8E1014'],
  ['Limitless', 'Planetshakers', '#16a34a', '#111111', '#ffffff']
];


  function openAlbums(t) {
    $('idpart').hidden = true;
    $('outfit').hidden = false;
    $('got').textContent = t;
    scrollTo(0, 0);
  }

  $('back3').onclick = () => step(true);

  function chooseAlbum(n) {
    const [title, artist, ...cols] = ALBUMS[n];
    [...$('albums').children].forEach((b, i) => b.className = i === n ? 'on' : '');
    const row = document.createElement('div');
    row.append(...cols.map(c => {
      const s = document.createElement('span');
      s.style.background = c;
      return s;
    }));
    const m = document.createElement('p');
    m.textContent = 'You chose “' + title + '”. Please wear an outfit in these colors at the Year-End Fellowship.';
    const st = document.createElement('p');
    st.textContent = db ? 'Saving…' : 'Preview mode: your choice is not saved.';
    $('pal').replaceChildren(row, m, st);
    $('pal').scrollIntoView({ behavior: 'smooth' });
    if (db) db.doc('outfits/' + uid).set({ name: $('name').value.trim(), album: title }).then(() => st.textContent = 'Your choice is saved.', () => st.textContent = 'Your choice was not saved. Please tap it again or tell the organizer.');
  }

  $('albums').append(...ALBUMS.map((a, n) => {
    const b = document.createElement('button');
    b.textContent = a[0] + ' – ' + a[1];
    b.onclick = () => chooseAlbum(n);
    return b;
  }));

  const note = t => $('sent').textContent = t;
  $('save').onclick = async () => {
    if (pick < 0) { note('Pick a song first.'); return; }
    if (!db) { openAlbums('Preview mode: your ID was not sent.'); return; }
    $('save').disabled = true;
    try {
      let q = 0.85, data = $('c').toDataURL('image/jpeg', q);
      while (data.length > 650000 && q > 0.3) data = $('c').toDataURL('image/jpeg', q -= 0.1);
      await db.doc('ids/' + uid).set({ name: $('name').value.trim(), data });
      note('ID submitted! You will get your printed ID at the Year-End Fellowship. If you change it, submit again.');
      openAlbums('ID submitted! You will get your printed ID at the Year-End Fellowship.');
    } catch (e) {
      note('Your ID was not sent. Please try again or tell the organizer.');
    }
    $('save').disabled = false;
  };

  async function watchIds() {
    const d = await use('downloads');
    if (!d) return;
    db.collection('ids').onSnapshot(q => {
      const h = document.createElement('h2');
      h.textContent = 'For printing (only you see this): ' + q.docs.length;
      $('admin').replaceChildren(h, ...q.docs.map(s => {
        const r = s.data(), b = document.createElement('button');
        b.textContent = 'Download ID: ' + r.name;
        b.onclick = async () => {
          const dataUrl = r.fetchData ? await r.fetchData() : r.data;
          const bytes = Uint8Array.from(atob(dataUrl.split(',')[1]), c => c.charCodeAt(0));
          d.save({ filename: 'id-' + s.id + '.jpg', data: new Blob([bytes], { type: 'image/jpeg' }) }).catch(() => note('The ID was not downloaded.'));
        };
        return b;
      }));
      $('idpart').before($('admin'));
    }, () => note('Could not load submitted IDs. Please reload.'));
  }

  const u = await use('user'), store = await use('db');
  uid = u && await u.id();
  if (!store || !uid) { say('Preview mode: song picks are not being reserved. Sign in to claim one.'); return; }
  db = store;
  owner = await u.isOwner();
  watchRsvp();
  if (owner) watchIds();
  db.collection('songs').onSnapshot(q => {
    claims = {};
    q.docs.forEach(d => claims[d.id.slice(1)] = d.data());
    const m = Object.keys(claims).find(k => claims[k].uid === uid);
    pick = m === undefined ? -1 : +m;
    if (m !== undefined && !$('name').value) $('name').value = claims[m].name;
    if ($('status').textContent === 'Loading songs…') say('Each song can only be taken once.');
    draw();
    list();
  }, () => say('Could not load songs. Please reload.'));
})();

