// The day it all started: 9 December 2024 (local time)
const START = { year: 2024, month: 11, day: 9 }; // month is 0-based (11 = December)
const startDate = new Date(START.year, START.month, START.day);

const $ = (id) => document.getElementById(id);
const DAY = 1000 * 60 * 60 * 24;

// Add ?anniversary to the URL to preview the 9 December pop-up on any day.
const params = new URLSearchParams(location.search);
const previewAnniversary = params.has('anniversary');

function isAnniversaryToday(now = new Date()) {
  return previewAnniversary ||
    (now.getMonth() === START.month && now.getDate() === START.day);
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function yearsTogether(now = new Date()) {
  let y = now.getFullYear() - START.year;
  const beforeAnniv = now.getMonth() < START.month ||
    (now.getMonth() === START.month && now.getDate() < START.day);
  if (beforeAnniv) y--;
  return Math.max(y, 0);
}

function nextAnniversary(now = new Date()) {
  let next = new Date(now.getFullYear(), START.month, START.day);
  if (next <= now) next = new Date(now.getFullYear() + 1, START.month, START.day);
  return next;
}

function split(ms) {
  const days = Math.floor(ms / DAY); ms -= days * DAY;
  const hours = Math.floor(ms / 3600000); ms -= hours * 3600000;
  const minutes = Math.floor(ms / 60000); ms -= minutes * 60000;
  return { days, hours, minutes, seconds: Math.floor(ms / 1000) };
}

function updateCountdown() {
  const now = new Date();

  const since = split(now - startDate);
  $('days').textContent = since.days;
  $('hours').textContent = since.hours;
  $('minutes').textContent = since.minutes;
  $('seconds').textContent = since.seconds;

  const next = nextAnniversary(now);
  const until = split(next - now);
  $('nDays').textContent = until.days;
  $('nHours').textContent = until.hours;
  $('nMinutes').textContent = until.minutes;
  $('nSeconds').textContent = until.seconds;

  const years = yearsTogether(now);
  const nextYears = next.getFullYear() - START.year;
  $('yearsTogether').textContent = years === 1 ? '1 year together' : `${years} years together`;
  $('nextTitle').textContent = isAnniversaryToday(now)
    ? `Happy ${ordinal(years || 1)} Anniversary 💞 Next one in`
    : `Countdown to Our ${ordinal(nextYears)} Anniversary`;
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ---------- Music: Blue by yung kai ----------
// If blue.mp3 sits next to index.html it plays the full song for everyone.
// Otherwise the Spotify player plays it (full song when logged in to Spotify
// in that browser, a 30-second preview when not).
const SPOTIFY_TRACK = 'spotify:track:3be9ACTxtcL6Zm4vJRUiPG';
const blueMp3 = $('blueMp3');
const musicToggle = $('musicToggle');
let spotify = null;          // Spotify embed controller, once loaded
let wantSpotifyPlay = false; // Start was pressed before Spotify finished loading

window.onSpotifyIframeApiReady = (IFrameAPI) => {
  IFrameAPI.createController($('spotify'), { uri: SPOTIFY_TRACK, width: '100%', height: 80 }, (controller) => {
    spotify = controller;
    if (wantSpotifyPlay) controller.play();
  });
};

// If Spotify's script can't load, still show a normal Spotify player to tap.
window.spotifyFallback = () => {
  if (spotify) return;
  const id = SPOTIFY_TRACK.split(':').pop();
  $('spotify').outerHTML = `<iframe src="https://open.spotify.com/embed/track/${id}" height="80" frameborder="0"
    allow="autoplay; clipboard-write; encrypted-media" loading="lazy" title="Blue by yung kai on Spotify"></iframe>`;
};

function playSpotify() {
  if (spotify) spotify.play(); else wantSpotifyPlay = true;
}

function startMusic() {
  blueMp3.play()
    .then(() => {
      musicToggle.hidden = false;
      musicToggle.classList.add('playing');
    })
    .catch(playSpotify); // no blue.mp3 (or it couldn't play): use Spotify
}

musicToggle.addEventListener('click', () => {
  if (blueMp3.paused) {
    blueMp3.play();
    musicToggle.classList.add('playing');
    musicToggle.setAttribute('aria-label', 'Pause music');
  } else {
    blueMp3.pause();
    musicToggle.classList.remove('playing');
    musicToggle.setAttribute('aria-label', 'Play music');
  }
});

function closeOverlay(el) {
  el.classList.add('fade');
  setTimeout(() => { el.hidden = true; }, 500);
}

// ---------- Opening screen ----------
// Every day: a start screen, Start plays Blue, then the main page.
// On 9 December the start screen is the anniversary pop-up instead.
const welcome = $('welcome');
const anniv = $('anniv');

if (isAnniversaryToday()) {
  welcome.hidden = true;
  anniv.hidden = false;
  $('annivYears').textContent = ordinal(yearsTogether() || 1);
  heartBurst(40);
  $('annivBtn').addEventListener('click', () => {
    startMusic();
    heartBurst(30);
    closeOverlay(anniv);
  });
} else {
  $('startBtn').addEventListener('click', () => {
    startMusic();
    closeOverlay(welcome);
  });
}

// ---------- Floating hearts ----------
const HEARTS = ['❤️', '💕', '💗', '💖', '🌷'];

function createHeart(burst = false) {
  const heart = document.createElement('div');
  heart.className = burst ? 'heart burst' : 'heart';
  heart.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
  heart.style.left = Math.random() * window.innerWidth + 'px';
  heart.style.fontSize = (10 + Math.random() * 20) + 'px';
  const duration = 4 + Math.random() * 3;
  heart.style.animationDuration = duration + 's';
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}

function heartBurst(count) {
  for (let i = 0; i < count; i++) setTimeout(() => createHeart(true), i * 60);
}

setInterval(() => createHeart(), 300);
