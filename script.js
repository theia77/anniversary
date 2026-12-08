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

// ---------- Music ----------
const bgMusic = $('bgMusic');
const annivMusic = $('annivMusic');
const musicToggle = $('musicToggle');
let currentTrack = null;

function playTrack(track) {
  currentTrack = track;
  musicToggle.hidden = false;
  return track.play()
    .then(() => {
      musicToggle.classList.add('playing');
      musicToggle.setAttribute('aria-label', 'Pause music');
    })
    .catch(() => { /* browser blocked autoplay or file missing */ });
}

musicToggle.addEventListener('click', () => {
  if (!currentTrack) return;
  if (currentTrack.paused) {
    playTrack(currentTrack);
  } else {
    currentTrack.pause();
    musicToggle.classList.remove('playing');
    musicToggle.setAttribute('aria-label', 'Play music');
  }
});

function closeOverlay(el) {
  el.classList.add('fade');
  setTimeout(() => { el.hidden = true; }, 500);
}

// ---------- Opening screen ----------
const welcome = $('welcome');
const anniv = $('anniv');

if (isAnniversaryToday()) {
  // Only on 9 December: the anniversary pop-up replaces the normal welcome screen.
  welcome.hidden = true;
  anniv.hidden = false;
  $('annivYears').textContent = ordinal(yearsTogether() || 1);
  heartBurst(40);

  // Try to start "Blue" right away; most browsers need a tap first,
  // so the button below starts it if autoplay is blocked.
  playTrack(annivMusic);

  $('annivBtn').addEventListener('click', () => {
    if (annivMusic.paused) playTrack(annivMusic);
    heartBurst(30);
    closeOverlay(anniv);
  });
} else {
  $('startBtn').addEventListener('click', () => {
    closeOverlay(welcome);
    playTrack(bgMusic);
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
