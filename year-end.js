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
  ["Keith & Kristyn Gretty", "2025", "Sing! Songs of the Bible"],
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

function fit(t, y, size, max) {
  do {
    x.font = `800 ${size}px Unbounded, sans-serif`;
    size -= 2;
  } while (x.measureText(t).width > max && size > 18);
  x.fillText(t, 70, y);
}

function draw() {
  x.clearRect(0, 0, 800, 1100);
  x.save();
  x.beginPath();
  x.roundRect(10, 10, 780, 1080, [220, 30, 30, 30]);
  x.clip();
  let g = x.createLinearGradient(0, 0, 500, 1100);
  [[0, '#ffd98a'], [0.25, '#9cc8ff'], [0.6, '#5a45c9'], [0.88, '#4b6fd0'], [1, '#a8d46f']].forEach(s => g.addColorStop(...s));
  x.fillStyle = g;
  x.fillRect(0, 0, 800, 1100);
  x.fillStyle = '#ffffff40';
  x.fillRect(670, 0, 130, 1100);
  x.save();
  x.translate(712, 60);
  x.rotate(Math.PI / 2);
  x.fillStyle = '#111';
  x.font = '800 46px Unbounded, sans-serif';
  x.fillText('THROUGH IT ALL', 0, 0);
  x.restore();
  x.save();
  x.beginPath();
  x.arc(350, 350, 260, 0, 7);
  x.clip();
  x.fillStyle = '#eee';
  x.fillRect(90, 90, 520, 520);
  if (img) {
    const s = 520 / Math.min(img.width, img.height) * $('zoom').value;
    x.drawImage(img, 350 - img.width * s / 2, 350 - img.height * s / 2, img.width * s, img.height * s);
  } else {
    x.fillStyle = '#555';
    x.font = '800 220px Unbounded, sans-serif';
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    x.fillText(($('name').value.trim()[0] || '♪').toUpperCase(), 350, 350);
  }
  x.restore();
  x.fillStyle = '#fff';
  fit($('name').value.trim() || 'Your Name', 770, 80, 570);
  x.fillRect(70, 830, 560, 4);
  x.font = '700 28px Figtree, sans-serif';
  x.fillText('MY SONG', 70, 900);
  fit(pick < 0 ? 'Pick one below' : SONGS[pick], 965, 52, 570);
  if (pick >= 0) {
    x.font = '700 28px Figtree, sans-serif';
    x.fillText(INFO[pick][0] + ' • Released ' + INFO[pick][1], 70, 1008, 580);
  }
  x.restore();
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
    say('Could not save your pick. Ask the organizer to give you edit access, then reload.');
  }
  busy = false;
  draw();
  list();
}

$('name').oninput = $('zoom').oninput = draw;
$('file').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const im = new Image();
  im.onload = () => { img = im; draw(); };
  im.onerror = () => say('That picture could not be opened. Try a JPG or PNG.');
  im.src = URL.createObjectURL(f);
};

list();
draw();
document.fonts.ready.then(draw);
setTimeout(() => $('load').hidden = true, 3000);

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
  } catch (e) {
    $('rsvp').textContent = 'Your RSVP was not saved. Ask the organizer for edit access.';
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
      while (data.length > 240000 && q > 0.3) data = $('c').toDataURL('image/jpeg', q -= 0.1);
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
        b.onclick = () => {
          const bytes = Uint8Array.from(atob(r.data.split(',')[1]), c => c.charCodeAt(0));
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
