(() => {
  // ========= CONFIG =========
  const AUDIO_FILE = "combined.mp3"; // adjust path if needed
  // =========================

  const $  = s => document.querySelector(s);
  const pad = n => String(n).padStart(2, '0');
  const fmt = s => !isFinite(s) ? "00:00" : `${pad(Math.floor(s/60))}:${pad(Math.floor(s%60))}`;

  const audio   = $('#player');
  const plToggle= $('#pl-toggle');
  const plBar   = $('#pl-bar');
  const plFill  = $('#pl-fill');
  const plCur   = $('#pl-cur');
  const plDur   = $('#pl-dur');
  const plNum   = $('#pl-num');
  const plName  = $('#pl-name');
  const plRate  = $('#pl-rate');
  const plVol   = $('#pl-volume');
  const plTheme = $('#pl-theme');
  const player  = document.querySelector('.player');

  // Load single file
  audio.src = AUDIO_FILE;
  plNum.textContent = "1";
  plName.textContent = "Splines: Concepts and Applications";

  // Controls
  plToggle.addEventListener('click', () => audio.paused ? audio.play() : audio.pause());
  plRate.addEventListener('change', () => { audio.playbackRate = parseFloat(plRate.value || "1"); });
  plVol.addEventListener('input', () => { audio.volume = parseFloat(plVol.value); });

  // Seek
  plBar.addEventListener('click', (e) => {
    const r = plBar.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    if (isFinite(audio.duration)) audio.currentTime = t * audio.duration;
  });

  // Updates
  audio.addEventListener('loadedmetadata', () => { plDur.textContent = fmt(audio.duration); });
  audio.addEventListener('timeupdate', () => {
    if (!isFinite(audio.duration)) return;
    plCur.textContent = fmt(audio.currentTime);
    plFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  });
  audio.addEventListener('play',  () => { plToggle.textContent = '⏸'; });
  audio.addEventListener('pause', () => { plToggle.textContent = '▶'; });
  audio.addEventListener('ended', () => { plToggle.textContent = '▶'; });

  // Theme toggle
  plTheme.addEventListener('click', () => {
    const cur = player.getAttribute('data-theme') || 'dark';
    const next = cur === 'dark' ? 'light' : 'dark';
    player.setAttribute('data-theme', next);
  });
})();