/* ============================================================
   BIRTHDAY WEBSITE — script.js
   ============================================================ */

'use strict';

// ── CONFIG ───────────────────────────────────────────────────
// Replace these with your real image paths / URLs.
// If an image is missing, a pretty gradient placeholder shows.
const PHOTOS = [
  { src: 'image 1.jpeg' },
  { src: 'img 2.jpeg' },
  { src: 'image3.jpeg' },
  { src: 'image 4 .jpeg' },
  { src: 'image 5.jpeg' },
  { src: 'image 6.jpeg' },
  { src: 'image 7 .jpeg' },
  { src: 'image 8.jpeg' },
];

// The letter text — each string = one paragraph / line block
const LETTER_LINES = [
  'Happy Birthday, Amma ❤️',
  '',
  'Thank you for always understanding me and being there for me, no matter what.',
  'I’m really sorry for all the times I shouted at you or didn’t listen to you.',
  'I know I’ve hurt you, and I truly regret it.',
  '',
  'It feels a little awkward for me to say this, but I realize something important —',
  'I’ve never really expressed my love for you properly.',
  'Since childhood, I wasn’t used to saying things like “I love you” or showing it openly,',
  'so it never came naturally to me.',
  'Even now, I still feel shy and unsure, but that doesn’t mean I don’t feel it.',
  '',
  'I’m also really sorry for not calling you often and not sharing enough about my life with you.',
  'It’s not that I don’t want to — sometimes I forget, and sometimes I just don’t do it.',
  'But I promise I’ll try to share more with you from now on.',
  '',
  'I may not say it often, but I really do love you, Amma.',
  'I always have.',
  '',
  'Thank you for everything you’ve done for me,',
  'and for always caring about me more than anyone else.',
  'I’m really sorry for hurting you, and I’ll try to be better.',
  '',
  'Love you always ❤️'
];

// ── UTILITIES ─────────────────────────────────────────────────
function $(sel) { return document.querySelector(sel); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active', 'exit');
    if (s.id !== id) s.classList.add('exit');
  });
  // Small delay so exit fade is visible
  setTimeout(() => {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('exit'));
    const target = document.getElementById(id);
    if (target) target.classList.add('active');
  }, 40);
}

// ── SCREEN 1 — INTRO ──────────────────────────────────────────
$('#btn-intro').addEventListener('click', () => {
  // Start background music (browsers require user gesture)
  const music = $('#bg-music');
  if (music && music.src && !music.error) {
    music.volume = 0.35;
    music.play().catch(() => {}); // graceful if file missing
  }
  showScreen('screen-envelope');
  animateEnvelopeEntry();
});

function animateEnvelopeEntry() {
  const env = $('#envelope');
  if (!env) return;
  env.style.transform = 'scale(.6) translateY(30px)';
  env.style.opacity = '0';
  env.style.transition = 'transform .7s cubic-bezier(.34,1.56,.64,1), opacity .7s ease';
  requestAnimationFrame(() => requestAnimationFrame(() => {
    env.style.transform = '';
    env.style.opacity = '';
  }));
}

// ── SCREEN 2 — ENVELOPE ───────────────────────────────────────
function openEnvelope() {
  const env = $('#envelope');
  const hint = $('#tap-hint');
  if (env.dataset.opened) return;
  env.dataset.opened = '1';
  env.classList.add('open');
  if (hint) {
    hint.style.transition = 'opacity .4s';
    hint.style.opacity = '0';
  }
  // After flap animation → go to letter
  setTimeout(() => showScreen('screen-letter'), 1000);
  setTimeout(() => startLetter(), 1100);
}

$('#envelope').addEventListener('click', openEnvelope);
$('#envelope').addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') openEnvelope();
});

// ── SCREEN 3 — LETTER ─────────────────────────────────────────
function startLetter() {
  // Play voice recording if available
  const voice = $('#voice-audio');
  if (voice) {
    voice.volume = 1;
    voice.play().catch(() => {}); // silent fail if no file
  }

  // Render lines
  const body = $('#letter-body');
  body.innerHTML = '';
  // Separate blank lines vs text lines for proper spacing
  LETTER_LINES.forEach(text => {
    const span = document.createElement('span');
    span.className = 'line' + (text === '' ? ' spacer' : '');
    span.textContent = text;
    body.appendChild(span);
  });

  // Stagger reveal only for non-spacer lines
  const lines = body.querySelectorAll('.line');
  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add('visible'), 300 + i * 420);
  });

  // Show next button after all lines reveal
  const delay = 300 + LETTER_LINES.length * 420 + 800;
  setTimeout(() => {
    const btn = $('#btn-letter-next');
    if (btn) btn.classList.remove('hidden');
  }, delay);
}

$('#btn-letter-next').addEventListener('click', () => {
  showScreen('screen-memories');
  buildMemoryString();
  launchMemHearts();
});



// ── SCREEN 5 — MEMORY STRING ──────────────────────────────────
function buildMemoryString() {
  const scene = $('#string-scene');
  if (!scene || scene.dataset.built) return;
  scene.dataset.built = '1';

  const emojis = ['🌸','🌺','💕','✨','💛','🌼','💗','🌹'];
  // Rotations alternate left/right naturally
  const rotations = [-6, 4, -8, 5, -4, 7, -5, 3];

  PHOTOS.forEach((p, i) => {
    // Wrapper that hangs from the rope
    const hanger = document.createElement('div');
    hanger.className = 'polaroid-hanger';
    // Staggered swing speed & phase
    hanger.style.setProperty('--swing-dur', (3.5 + Math.random() * 2).toFixed(2) + 's');
    hanger.style.setProperty('--swing-delay', (i * 0.4).toFixed(2) + 's');

    // Clip art above polaroid
    const clip = document.createElement('div');
    clip.className = 'photo-clip';

    // Heart decorations beside the clip
    const heartL = document.createElement('span');
    heartL.className = 'clip-heart clip-heart-l';
    heartL.textContent = emojis[i % emojis.length];

    const heartR = document.createElement('span');
    heartR.className = 'clip-heart clip-heart-r';
    heartR.textContent = emojis[(i + 3) % emojis.length];

    // Polaroid frame
    const polaroid = document.createElement('div');
    polaroid.className = 'polaroid';
    polaroid.style.setProperty('--rot', (rotations[i % rotations.length]) + 'deg');

    // Photo inside
    const img = new Image();
    img.alt = `Memory ${i + 1}`;
    img.className = 'polaroid-img';

    img.onload = () => {
      polaroid.insertBefore(img, polaroid.firstChild);
    };
    img.onerror = () => {
      const ph = document.createElement('div');
      ph.className = 'polaroid-placeholder';
      ph.textContent = emojis[i % emojis.length];
      polaroid.insertBefore(ph, polaroid.firstChild);
    };
    img.src = p.src;

    // Label at bottom of polaroid
    const label = document.createElement('div');
    label.className = 'polaroid-label';
    label.textContent = p.caption || '♥';

    polaroid.appendChild(label);
    hanger.appendChild(clip);
    hanger.appendChild(heartL);
    hanger.appendChild(heartR);
    hanger.appendChild(polaroid);
    scene.appendChild(hanger);

    // Stagger entrance
    setTimeout(() => hanger.classList.add('visible'), 200 + i * 180);
  });
}

function launchMemHearts() {
  const bg = $('#mem-hearts-bg');
  if (!bg || bg.dataset.built) return;
  bg.dataset.built = '1';

  const chars = ['❤️','🩷','💕','💖','🌸','✨','💗','💝','🌺','💛'];
  for (let i = 0; i < 22; i++) {
    const h = document.createElement('span');
    h.className = 'mem-float-heart';
    h.textContent = chars[Math.floor(Math.random() * chars.length)];
    h.style.setProperty('--mhx', (2 + Math.random() * 96) + '%');
    h.style.setProperty('--mhd', (6 + Math.random() * 8) + 's');
    h.style.setProperty('--mhdelay', (Math.random() * 10) + 's');
    h.style.setProperty('--mhfs', (0.7 + Math.random() * 1.2).toFixed(2) + 'rem');
    bg.appendChild(h);
  }
}

$('#btn-memories-next').addEventListener('click', () => {
  showScreen('screen-final');
  launchHearts();
});

// Re-observe whenever memories screen becomes active
const memMutObs = new MutationObserver(() => {
  if ($('#screen-memories').classList.contains('active')) {
    buildMemoryString();
    launchMemHearts();
  }
});
memMutObs.observe($('#screen-memories'), { attributeFilter: ['class'] });

// ── SCREEN 5 — FINAL HEARTS ───────────────────────────────────
function launchHearts() {
  const layer = $('#hearts-layer');
  if (!layer) return;

  const heartChars = ['❤️','🩷','💕','💗','💖','🌸','✨','💝'];
  const total = 28;

  for (let i = 0; i < total; i++) {
    const h = document.createElement('span');
    h.className = 'floating-heart';
    h.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];

    const x = 2 + Math.random() * 96;
    const dur = 5 + Math.random() * 6;
    const delay = Math.random() * 8;
    const fs = (.9 + Math.random() * 1.6).toFixed(2);

    h.style.setProperty('--x', x + '%');
    h.style.setProperty('--dur', dur + 's');
    h.style.setProperty('--delay', delay + 's');
    h.style.setProperty('--fs', fs + 'rem');

    layer.appendChild(h);
  }
}


