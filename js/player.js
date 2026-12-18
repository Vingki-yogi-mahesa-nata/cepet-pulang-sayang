/* =====================================================
   player.js - logika pemutar musik (putar, jeda, slider,
   volume, antrean lagu). Data lagu ada di config.js.
   ===================================================== */

let index = 0;

const $ = (id) => document.getElementById(id);
const $$ = $;   // alias, dipakai juga oleh file js lainnya
const player = $("player");
const seek = $("seek"), seekFill = $("seekFill");
const vol = $("vol"), volFill = $("volFill");
const elapsedEl = $("elapsed"), remainingEl = $("remaining");

const audio = new Audio();      // satu elemen audio dipakai bergantian untuk semua lagu
audio.volume = 0.75;
let hasAudio = false;           // true bila lagu aktif punya file audio (src)
let raf = 0;
let duration = TRACKS[0].dur;
let current  = START_AT;
let playing  = false;
let dragging = false;
let last     = 0;

const fmt = (s) => {
  s = Math.max(0, Math.floor(s));
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
};

function render() {
  const pct = duration ? (current / duration) * 100 : 0;
  seekFill.style.width = pct + "%";
  seek.setAttribute("aria-valuenow", Math.round(pct));
  elapsedEl.textContent = fmt(current);
  remainingEl.textContent = "-" + fmt(duration - current);
}

function setPlaying(state) {
  playing = state;
  player.classList.toggle("paused", !state);
  if (hasAudio) state ? audio.play().catch(() => {}) : audio.pause();
  if (state) { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); }
}

function tick(now) {
  if (!playing) return;
  if (!dragging) {
    if (hasAudio) current = audio.currentTime;
    else current += (now - last) / 1000;
    last = now;
    // lagu berfile audio pindah lewat event "ended"; mode simulasi pindah di sini
    if (!hasAudio && current >= duration) { loadTrack(index + 1, true); return; }
    render();
  }
  raf = requestAnimationFrame(tick);
}

function seekTo(t) {
  current = Math.min(Math.max(t, 0), duration);
  if (hasAudio) audio.currentTime = current;
  render();
}

/* slider generik: seret mouse/jari atau pakai tombol panah */
function makeSlider(el, onChange, onStart, onEnd) {
  const ratioFrom = (e) => {
    const r = el.getBoundingClientRect();
    return Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
  };
  el.addEventListener("pointerdown", (e) => {
    el.setPointerCapture(e.pointerId);
    el.classList.add("dragging");
    onStart && onStart();
    onChange(ratioFrom(e));
  });
  el.addEventListener("pointermove", (e) => {
    if (el.classList.contains("dragging")) onChange(ratioFrom(e));
  });
  const stop = () => { el.classList.remove("dragging"); onEnd && onEnd(); };
  el.addEventListener("pointerup", stop);
  el.addEventListener("pointercancel", stop);
}

makeSlider(seek,
  (r) => seekTo(r * duration),
  () => { dragging = true; },
  () => { dragging = false; last = performance.now(); }
);

const setVolume = (r) => {
  volFill.style.width = (r * 100) + "%";
  vol.setAttribute("aria-valuenow", Math.round(r * 100));
  audio.volume = r;
};
makeSlider(vol, setVolume);

seek.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") seekTo(current + 5);
  if (e.key === "ArrowLeft")  seekTo(current - 5);
});
vol.addEventListener("keydown", (e) => {
  const now = parseFloat(volFill.style.width) / 100;
  if (e.key === "ArrowRight") setVolume(Math.min(now + 0.05, 1));
  if (e.key === "ArrowLeft")  setVolume(Math.max(now - 0.05, 0));
});

/* ---- antrean & ganti lagu ---- */
const coverEl = $("cover"), coverImg = $("coverImg");
const coverDefault = coverEl.style.background;
const queueList = $("queueList");

const fmtDur = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");

TRACKS.forEach((t, i) => {
  const li = document.createElement("li");
  li.innerHTML = `
    <button class="track" type="button" data-i="${i}">
      <div class="thumb"></div>
      <div class="info"><b></b><span></span></div>
      <time>${fmtDur(t.dur)}</time>
    </button>`;
  li.querySelector("b").textContent = t.title;
  li.querySelector("span").textContent = t.artist;
  li.querySelector(".thumb").style.background = t.art || "";
  if (!t.art) li.querySelector(".thumb").style.backgroundImage = "url(cover.jpg), linear-gradient(180deg,#6f86c9,#1d2548 55%,#05070f)";
  li.querySelector(".thumb").style.backgroundSize = "cover";
  queueList.appendChild(li);
});

function loadTrack(i, autoplay) {
  index = (i + TRACKS.length) % TRACKS.length;
  const t = TRACKS[index];
  $("title").textContent = t.title;
  $("artist").textContent = t.artist;
  duration = t.dur;
  current = index === 0 ? START_AT : 0;
  if (coverImg) coverImg.style.display = t.art ? "none" : "";
  coverEl.style.background = t.art || "";
  $$("wall").style.background = t.art || "";
  document.querySelectorAll(".track").forEach((b) =>
    b.classList.toggle("active", Number(b.dataset.i) === index));
  hasAudio = !!t.src;
  if (hasAudio) {
    audio.src = t.src;
    audio.currentTime = current;
  } else {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  render();
  setPlaying(autoplay);
}

queueList.addEventListener("click", (e) => {
  const b = e.target.closest(".track");
  if (!b) return;
  loadTrack(Number(b.dataset.i), true);
  window.scrollTo({ top: 0, behavior: "smooth" });
});

$("toggle").addEventListener("click", () => {
  if (current >= duration) seekTo(0);
  setPlaying(!playing);
});
// Sebelumnya: ulang dari awal jika sudah lewat 3 detik, selain itu lagu sebelumnya
$("prev").addEventListener("click", () => {
  if (current > 3) seekTo(0); else loadTrack(index - 1, playing);
});
// Berikutnya: lagu selanjutnya di antrean
$("next").addEventListener("click", () => loadTrack(index + 1, playing));

audio.addEventListener("loadedmetadata", () => {
  duration = audio.duration;
  const start = index === 0 ? Math.min(START_AT, duration) : 0;
  audio.currentTime = start;
  current = start;
  const tm = document.querySelector(".track.active time");
  if (tm) tm.textContent = fmtDur(Math.round(duration));
  render();
});
audio.addEventListener("ended", () => loadTrack(index + 1, true));
audio.addEventListener("error", () => {
  if (!audio.getAttribute("src")) return;
  // file lagu tidak ditemukan: lanjut dalam mode simulasi supaya tampilan tetap jalan
  console.warn("File lagu tidak bisa dimuat:", audio.getAttribute("src"));
  hasAudio = false;
  last = performance.now();
});

loadTrack(0, false);
