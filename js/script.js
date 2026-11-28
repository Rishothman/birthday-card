// Initialize Lucide icons
lucide.createIcons();

// Gift Message Collections
const thankYouMessages = [
  { id: 1, text: "Thank you for staying by my side, even during my hardest days." },
  { id: 2, text: "Thank you for understanding me, even when I struggle to explain my feelings." },
  { id: 3, text: "Thank you for making my ordinary days feel special and beautiful." },
  { id: 4, text: "Thank you for supporting my dreams and encouraging me to become a better person." },
  { id: 5, text: "Thank you for accepting my imperfections, overthinking and childish behaviour." },
  { id: 6, text: "Thank you for giving me beautiful memories that I will cherish forever." },
  { id: 7, text: "Thank you for coming into my life and making me feel what it is like to be truly loved. ❤️" }
];

const sorryMessages = [
  { id: 1, text: "I'm sorry for the times I hurt you, even when I never intended to." },
  { id: 2, text: "I'm sorry for overthinking little things and sometimes making situations difficult." },
  { id: 3, text: "I'm sorry for the moments I failed to understand your feelings." },
  { id: 4, text: "I'm sorry for being childish sometimes and expecting you to understand everything without explaining." },
  { id: 5, text: "I'm sorry for the times my words or actions made you feel unappreciated." },
  { id: 6, text: "I'm sorry for every tear, every disappointment and every moment I made your heart feel heavy. I never want to be the reason behind your sadness. ❤️" }
];

const galleryData = [
  {
    url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80",
    caption: "The day our hearts aligned",
    date: "Sunset walk by the coast"
  },
  {
    url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
    caption: "Laughter in the little things",
    date: "Our favorite coffee dates"
  },
  {
    url: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80",
    caption: "Under the endless night sky",
    date: "Countless talks under starlight"
  },
  {
    url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
    caption: "Warm smiles & forever memories",
    date: "Every adventure by your side"
  }
];

// State Variables
let currentPage = 1;
let openedThankYouGifts = new Set();
let openedSorryGifts = new Set();
let currentGalleryIndex = 0;
let candlesExtinguished = false;

// --- Page Navigation ---
function goToPage(pageNumber) {
  if (pageNumber < 1 || pageNumber > 5) return;

  // Hide all pages
  for (let i = 1; i <= 5; i++) {
    const pageEl = document.getElementById(`page-${i}`);
    if (pageEl) {
      pageEl.classList.add('hidden');
      pageEl.classList.remove('flex');
    }
  }

  // Show active page with gentle fade
  const activeEl = document.getElementById(`page-${pageNumber}`);
  if (activeEl) {
    activeEl.classList.remove('hidden');
    activeEl.classList.add('flex');
  }

  currentPage = pageNumber;

  // Update step indicator
  document.getElementById('current-step-display').innerText = `0${pageNumber}`;
  document.getElementById('journey-progress-bar').style.width = `${pageNumber * 20}%`;

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger celebratory confetti on final page
  if (pageNumber === 5) {
    triggerConfetti(0.3);
  }
}

// --- Page 01: Password Verification ---
function verifyPassword() {
  const input = document.getElementById('secret-password-input');
  const feedback = document.getElementById('password-feedback');
  const feedbackText = document.getElementById('feedback-text');
  const passwordBox = document.getElementById('password-box');
  const lockIcon = document.getElementById('lock-icon');
  const lockContainer = document.getElementById('lock-icon-container');

  const val = input.value.trim().toLowerCase();

  // Accepted passwords: blank/demo, or "thirishan", "love", "thangam", "birthday", "1234"
  const isValid = (val === '' || val === 'thirishan' || val === 'thangam' || val === 'love' || val === 'birthday' || val === '1234');

  if (isValid) {
    // Success State
    feedback.className = "min-h-[28px] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all text-emerald-600 opacity-100";
    feedbackText.innerHTML = "Ohh! You remember. That's good 😂 ♡";

    // Unlock animation
    lockContainer.classList.remove('pulse-glow');
    lockContainer.classList.add('scale-110', 'bg-emerald-100', 'border-emerald-400');
    lockIcon.setAttribute('data-lucide', 'lock-keyhole-open');
    lockIcon.classList.remove('text-deepRose');
    lockIcon.classList.add('text-emerald-600');
    lucide.createIcons();

    triggerConfetti(0.4);

    // Start melody smoothly if not playing yet
    if (!isMusicPlaying) {
      playAudio();
    }

    // Auto transition after short delay
    setTimeout(() => {
      goToPage(2);
    }, 1100);

  } else {
    // Error State
    feedback.className = "min-h-[28px] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all text-rose-600 opacity-100";
    feedbackText.innerText = "Do you forget our bond code! 😭";
    passwordBox.classList.add('shake-anim');
    setTimeout(() => {
      passwordBox.classList.remove('shake-anim');
    }, 600);
  }
}

function togglePasswordVisibility() {
  const input = document.getElementById('secret-password-input');
  const eyeIcon = document.getElementById('eye-icon');
  if (input.type === 'password') {
    input.type = 'text';
    eyeIcon.setAttribute('data-lucide', 'eye-off');
  } else {
    input.type = 'password';
    eyeIcon.setAttribute('data-lucide', 'eye');
  }
  lucide.createIcons();
}

// --- Modal Handling for Gift Boxes ---
function openGiftModal(type, id) {
  let data, title, catBadge;
  if (type === 'thankyou') {
    data = thankYouMessages.find(m => m.id === id);
    title = `Gratitude Thought #${id}`;
    catBadge = "Thank You Gift";
    openedThankYouGifts.add(id);

    // Mark box card as opened
    const box = document.getElementById(`ty-box-${id}`);
    if (box) {
      box.querySelector('.status-badge').classList.remove('opacity-0');
      box.classList.add('bg-white/95', 'border-primaryRose/60');
    }
    document.getElementById('page2-counter').innerText = `${openedThankYouGifts.size} of 7 gifts opened`;

  } else {
    data = sorryMessages.find(m => m.id === id);
    title = `Heartfelt Apology #${id}`;
    catBadge = "Apology From Heart";
    openedSorryGifts.add(id);

    const box = document.getElementById(`sorry-box-${id}`);
    if (box) {
      box.querySelector('.status-badge').classList.remove('opacity-0');
      box.classList.add('bg-white/95', 'border-primaryRose/60');
    }
    document.getElementById('page3-counter').innerText = `${openedSorryGifts.size} of 6 apologies read`;
  }

  // Populate Modal Content
  document.getElementById('modal-category-badge').innerText = catBadge;
  document.getElementById('modal-num-badge').innerText = `Box #${id}`;
  document.getElementById('modal-title').innerText = title;
  document.getElementById('modal-message-body').innerText = `"${data.text}"`;

  // Show Modal
  const modal = document.getElementById('message-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  modal.querySelector('.glass-card').classList.remove('scale-95');
  modal.querySelector('.glass-card').classList.add('scale-100');

  // Small confetti burst
  triggerConfetti(0.15);
}

function closeModal() {
  const modal = document.getElementById('message-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
  modal.querySelector('.glass-card').classList.add('scale-95');
  modal.querySelector('.glass-card').classList.remove('scale-100');
}

// --- Page 04: Photo Gallery Logic ---
function updateGalleryUI() {
  const current = galleryData[currentGalleryIndex];
  const mainImg = document.getElementById('gallery-main-img');
  const caption = document.getElementById('gallery-main-caption');
  const date = document.getElementById('gallery-main-date');

  // Quick fade transition
  mainImg.style.opacity = '0.4';
  setTimeout(() => {
    mainImg.src = current.url;
    caption.innerText = current.caption;
    date.innerText = current.date;
    mainImg.style.opacity = '1';
  }, 150);

  // Update dots
  const dotsContainer = document.getElementById('gallery-dots');
  const dots = dotsContainer.querySelectorAll('button');
  dots.forEach((dot, idx) => {
    if (idx === currentGalleryIndex) {
      dot.className = "w-4 h-2.5 rounded-full bg-primaryRose transition-all";
    } else {
      dot.className = "w-2.5 h-2.5 rounded-full bg-softPink hover:bg-primaryRose/50 transition-all";
    }
  });

  // Update thumbnail borders
  const thumbs = document.querySelectorAll('.photo-thumb');
  thumbs.forEach((th, idx) => {
    if (idx === currentGalleryIndex) {
      th.classList.add('border-primaryRose', 'scale-105');
      th.classList.remove('border-transparent');
    } else {
      th.classList.remove('border-primaryRose', 'scale-105');
      th.classList.add('border-transparent');
    }
  });
}

function nextPhoto() {
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryData.length;
  updateGalleryUI();
}

function prevPhoto() {
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryData.length) % galleryData.length;
  updateGalleryUI();
}

function setPhoto(idx) {
  currentGalleryIndex = idx;
  updateGalleryUI();
}

function openPhotoPreview() {
  const modal = document.getElementById('photo-preview-modal');
  const img = document.getElementById('modal-full-img');
  const caption = document.getElementById('modal-full-caption');
  const cur = galleryData[currentGalleryIndex];

  img.src = cur.url;
  caption.innerText = `${cur.caption} — ${cur.date}`;

  modal.classList.remove('opacity-0', 'pointer-events-none');
}

function closePhotoPreview() {
  const modal = document.getElementById('photo-preview-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
}

// --- Page 05: Cake & Candle Blowing ---
function blowCandles() {
  const flames = [document.getElementById('flame-1'), document.getElementById('flame-2'), document.getElementById('flame-3')];
  const btn = document.getElementById('blow-candles-btn');
  const btnText = document.getElementById('blow-btn-text');

  if (!candlesExtinguished) {
    // Blow out candles
    flames.forEach(f => {
      f.classList.remove('flickering-flame');
      f.style.opacity = '0';
      f.style.transition = 'all 0.5s ease-out';
    });

    candlesExtinguished = true;
    btnText.innerText = "Wish Made! Relight Candles ✨";
    btn.classList.add('bg-emerald-50', 'text-emerald-700', 'border-emerald-300');

    // Big confetti burst
    triggerConfetti(1.0);
  } else {
    // Relight candles
    flames.forEach(f => {
      f.classList.add('flickering-flame');
      f.style.opacity = '1';
    });
    candlesExtinguished = false;
    btnText.innerText = "Make a Wish & Blow Candles 🎂";
    btn.classList.remove('bg-emerald-50', 'text-emerald-700', 'border-emerald-300');
  }
}

// --- Page 05: Birthday Letter Modal ---
function openLetterModal() {
  const modal = document.getElementById('letter-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  modal.querySelector('div').classList.remove('scale-95');
  modal.querySelector('div').classList.add('scale-100');
  triggerConfetti(0.3);
}

function closeLetterModal() {
  const modal = document.getElementById('letter-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
  modal.querySelector('div').classList.add('scale-95');
  modal.querySelector('div').classList.remove('scale-100');
}

// ==============================================================
// ENHANCED ROMANTIC SOUNDTRACK & WEB AUDIO SYNTHESIZER ENGINE
// ==============================================================
let isMusicPlaying = false;
let currentTrackType = 'preset'; // 'preset' or 'custom'
let currentPresetKey = 'piano';
let customAudioSourceUrl = '';
let currentVolume = 0.75;
let isMuted = false;
let webAudioCtx = null;
let synthIntervalId = null;
let synthStep = 0;
let synthGainNode = null;

// Presets metadata & musical notes definition (Hz)
const romanticPresets = {
  piano: {
    title: "Romantic Piano Romance",
    subtitle: "Warm Synthesized Acoustic Piano",
    notes: [261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 329.63, 349.23, 440.00, 523.25, 392.00, 329.63], // C - E - G - C5 - B4 - G - E - F - A - C5 - G - E
    speed: 380,
    waveType: 'triangle'
  },
  ballad: {
    title: "Acoustic Love Ballad",
    subtitle: "Gentle Tender Chords",
    notes: [220.00, 277.18, 329.63, 440.00, 246.94, 311.13, 369.99, 493.88, 196.00, 246.94, 293.66, 392.00], // A minor - B - G
    speed: 460,
    waveType: 'sine'
  },
  sunset: {
    title: "Warm Sunset Strings",
    subtitle: "Dreamy Ethereal Harmonies",
    notes: [349.23, 440.00, 523.25, 659.25, 329.63, 392.00, 493.88, 587.33, 261.63, 329.63, 392.00, 523.25], // Fmaj7 - Em7 - Cmaj7
    speed: 520,
    waveType: 'sine'
  },
  lofi: {
    title: "Soft Lofi Heartbeats",
    subtitle: "Relaxed Romantic Chords",
    notes: [174.61, 261.63, 329.63, 392.00, 164.81, 246.94, 311.13, 392.00, 146.83, 220.00, 261.63, 329.63],
    speed: 440,
    waveType: 'triangle'
  }
};

function initWebAudio() {
  if (!webAudioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    webAudioCtx = new AudioContextClass();
    synthGainNode = webAudioCtx.createGain();
    synthGainNode.gain.setValueAtTime(isMuted ? 0 : currentVolume, webAudioCtx.currentTime);
    synthGainNode.connect(webAudioCtx.destination);
  }
  if (webAudioCtx.state === 'suspended') {
    webAudioCtx.resume();
  }
}

function playSynthNote(freq, type = 'sine', duration = 0.8) {
  if (!webAudioCtx || isMuted) return;
  try {
    const osc = webAudioCtx.createOscillator();
    const noteGain = webAudioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, webAudioCtx.currentTime);

    // Envelope: soft attack, gentle decay for piano-like touch
    const now = webAudioCtx.currentTime;
    noteGain.gain.setValueAtTime(0, now);
    noteGain.gain.linearRampToValueAtTime(0.35, now + 0.05);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(noteGain);
    noteGain.connect(synthGainNode);

    osc.start(now);
    osc.stop(now + duration);
  } catch (e) {
    console.warn("Audio note play error", e);
  }
}

function startSynthMelody(presetKey) {
  stopSynthMelody();
  initWebAudio();

  const preset = romanticPresets[presetKey] || romanticPresets.piano;
  synthStep = 0;

  // Play first note right away
  playSynthNote(preset.notes[0], preset.waveType, preset.speed / 500);

  synthIntervalId = setInterval(() => {
    synthStep = (synthStep + 1) % preset.notes.length;
    const note = preset.notes[synthStep];
    playSynthNote(note, preset.waveType, 0.9);
  }, preset.speed);
}

function stopSynthMelody() {
  if (synthIntervalId) {
    clearInterval(synthIntervalId);
    synthIntervalId = null;
  }
}

// --- Master Play / Pause Controller ---
function playAudio() {
  initWebAudio();

  const audioElement = document.getElementById('romantic-audio');

  if (currentTrackType === 'custom' && customAudioSourceUrl) {
    stopSynthMelody();
    audioElement.src = customAudioSourceUrl;
    audioElement.volume = isMuted ? 0 : currentVolume;
    audioElement.play().catch(e => {
      console.warn("Audio element play error, falling back to synthesizer", e);
      startSynthMelody(currentPresetKey);
    });
  } else {
    audioElement.pause();
    startSynthMelody(currentPresetKey);
  }

  isMusicPlaying = true;
  updateMusicPlayerUI();
}

function pauseAudio() {
  const audioElement = document.getElementById('romantic-audio');
  audioElement.pause();
  stopSynthMelody();
  isMusicPlaying = false;
  updateMusicPlayerUI();
}

function toggleMusic() {
  if (isMusicPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

function togglePlayPauseFromModal() {
  toggleMusic();
}

function selectPresetTrack(key) {
  if (!romanticPresets[key]) return;
  currentTrackType = 'preset';
  currentPresetKey = key;

  // Update UI preset selection borders
  updatePresetGridSelection();

  // Update now playing labels
  const track = romanticPresets[key];
  document.getElementById('player-track-name').innerText = track.title;
  document.getElementById('player-track-sub').innerText = track.subtitle;
  document.getElementById('audio-type-badge').innerText = "Synthesized Melodic Chords";

  // If currently playing, switch on the fly
  if (isMusicPlaying) {
    playAudio();
  }
}

function updatePresetGridSelection() {
  const cards = document.querySelectorAll('.preset-card');
  const keys = ['piano', 'ballad', 'sunset', 'lofi'];
  cards.forEach((card, i) => {
    if (keys[i] === currentPresetKey && currentTrackType === 'preset') {
      card.className = "preset-card text-left p-2.5 rounded-xl border-2 border-primaryRose bg-white shadow-sm flex items-center gap-2.5 transition-all group";
    } else {
      card.className = "preset-card text-left p-2.5 rounded-xl border border-softPink bg-white/70 hover:bg-white text-left flex items-center gap-2.5 transition-all group";
    }
  });
}

function applyCustomAudioUrl() {
  const urlInput = document.getElementById('custom-audio-url');
  const val = urlInput.value.trim();
  if (!val) return;

  customAudioSourceUrl = val;
  currentTrackType = 'custom';

  document.getElementById('player-track-name').innerText = "Our Chosen Song ♡";
  document.getElementById('player-track-sub').innerText = "Custom MP3 Stream";
  document.getElementById('audio-type-badge').innerText = "Custom Audio Stream";

  // Deselect preset highlights
  const cards = document.querySelectorAll('.preset-card');
  cards.forEach(c => c.className = "preset-card text-left p-2.5 rounded-xl border border-softPink bg-white/70 hover:bg-white text-left flex items-center gap-2.5 transition-all group");

  playAudio();
  triggerConfetti(0.2);
}

function handleAudioFileUpload(event) {
  const file = event.target.files[0];
  if (file) {
    const fileUrl = URL.createObjectURL(file);
    customAudioSourceUrl = fileUrl;
    currentTrackType = 'custom';

    document.getElementById('player-track-name').innerText = file.name.replace(/\.[^/.]+$/, "");
    document.getElementById('player-track-sub').innerText = "Local Uploaded Track";
    document.getElementById('audio-type-badge').innerText = "Local MP3 File";

    const cards = document.querySelectorAll('.preset-card');
    cards.forEach(c => c.className = "preset-card text-left p-2.5 rounded-xl border border-softPink bg-white/70 hover:bg-white text-left flex items-center gap-2.5 transition-all group");

    playAudio();
    triggerConfetti(0.3);
  }
}

function changeVolume(val) {
  currentVolume = parseFloat(val);
  document.getElementById('volume-value-text').innerText = `${Math.round(currentVolume * 100)}%`;

  if (synthGainNode && webAudioCtx) {
    synthGainNode.gain.setValueAtTime(isMuted ? 0 : currentVolume, webAudioCtx.currentTime);
  }
  const audioEl = document.getElementById('romantic-audio');
  if (audioEl) {
    audioEl.volume = isMuted ? 0 : currentVolume;
  }
}

function toggleMute() {
  isMuted = !isMuted;
  const volIcon = document.getElementById('volume-icon');
  if (isMuted) {
    volIcon.setAttribute('data-lucide', 'volume-x');
    if (synthGainNode && webAudioCtx) synthGainNode.gain.setValueAtTime(0, webAudioCtx.currentTime);
    document.getElementById('romantic-audio').volume = 0;
  } else {
    volIcon.setAttribute('data-lucide', 'volume-2');
    if (synthGainNode && webAudioCtx) synthGainNode.gain.setValueAtTime(currentVolume, webAudioCtx.currentTime);
    document.getElementById('romantic-audio').volume = currentVolume;
  }
  lucide.createIcons();
}

function saveAsOurSoundtrack() {
  try {
    const soundtrackConfig = {
      trackType: currentTrackType,
      presetKey: currentPresetKey,
      customUrl: currentTrackType === 'custom' ? customAudioSourceUrl : '',
      volume: currentVolume
    };
    localStorage.setItem('thirishan_soundtrack_choice', JSON.stringify(soundtrackConfig));

    const hint = document.getElementById('soundtrack-save-hint');
    hint.innerText = "Saved as Thirishan's official melody! ♡";
    hint.classList.add('text-emerald-600', 'font-semibold');

    triggerConfetti(0.4);

    if (!isMusicPlaying) {
      playAudio();
    }

    setTimeout(() => {
      closeMusicModal();
    }, 800);
  } catch (e) {
    console.error("Storage error", e);
  }
}

function loadSavedSoundtrack() {
  try {
    const saved = localStorage.getItem('thirishan_soundtrack_choice');
    if (saved) {
      const config = JSON.parse(saved);
      if (config.trackType === 'preset' && config.presetKey) {
        selectPresetTrack(config.presetKey);
      } else if (config.trackType === 'custom' && config.customUrl) {
        customAudioSourceUrl = config.customUrl;
        document.getElementById('custom-audio-url').value = config.customUrl;
        applyCustomAudioUrl();
      }
      if (config.volume !== undefined) {
        currentVolume = config.volume;
        document.getElementById('volume-slider').value = currentVolume;
        changeVolume(currentVolume);
      }
    }
  } catch (e) {}
}

function updateMusicPlayerUI() {
  const discIcon = document.getElementById('music-disc-icon');
  const statusText = document.getElementById('music-status-text');
  const navEq = document.getElementById('nav-eq-bars');
  const modalVinyl = document.getElementById('modal-vinyl-disc');
  const modalPlayIcon = document.getElementById('modal-play-icon');
  const modalPlayBtnText = document.getElementById('modal-play-btn-text');
  const modalEqWave = document.getElementById('modal-eq-wave');

  if (isMusicPlaying) {
    statusText.innerText = "Melody Playing ♫";
    discIcon.classList.add('animate-spin');
    navEq.classList.remove('hidden');
    navEq.classList.add('flex');

    modalVinyl.classList.add('animate-spin');
    modalPlayIcon.setAttribute('data-lucide', 'pause');
    modalPlayBtnText.innerText = "Pause";
    modalEqWave.classList.remove('opacity-40');
  } else {
    statusText.innerText = "Play Melody ♡";
    discIcon.classList.remove('animate-spin');
    navEq.classList.add('hidden');
    navEq.classList.remove('flex');

    modalVinyl.classList.remove('animate-spin');
    modalPlayIcon.setAttribute('data-lucide', 'play');
    modalPlayBtnText.innerText = "Play";
    modalEqWave.classList.add('opacity-40');
  }
  lucide.createIcons();
}

// Modal visibility handlers
function openMusicModal() {
  const modal = document.getElementById('music-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  const card = modal.querySelector('.glass-card');
  card.classList.remove('scale-95');
  card.classList.add('scale-100');
}

function closeMusicModal() {
  const modal = document.getElementById('music-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
  const card = modal.querySelector('.glass-card');
  card.classList.add('scale-95');
  card.classList.remove('scale-100');
}

// Close modal if background tapped
document.getElementById('music-modal').addEventListener('click', (e) => {
  if (e.target.id === 'music-modal') {
    closeMusicModal();
  }
});

// --- Device Preview Viewport Mode (Desktop Full vs Mobile Mockup) ---
function setDeviceView(mode) {
  const appContainer = document.getElementById('app-container');
  const fullBtn = document.getElementById('view-mode-full');
  const mobileBtn = document.getElementById('view-mode-mobile');

  if (mode === 'mobile') {
    appContainer.className = "w-full max-w-[400px] min-h-[780px] bg-white/95 rounded-[44px] shadow-[0_25px_60px_rgba(146,46,80,0.25)] border-[8px] border-[#241828] p-4 relative z-10 overflow-hidden transition-all duration-500 my-4";

    mobileBtn.className = "px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 bg-primaryRose text-white shadow-sm font-semibold";
    fullBtn.className = "px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 text-deepRose hover:bg-softPink/40";
  } else {
    appContainer.className = "w-full max-w-5xl transition-all duration-500 relative z-10";

    fullBtn.className = "px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 bg-primaryRose text-white shadow-sm font-semibold";
    mobileBtn.className = "px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 text-deepRose hover:bg-softPink/40";
  }
}

// --- Floating Ambient Heart Particles Generator ---
function createAmbientHearts() {
  const container = document.getElementById('particles-container');
  const heartSymbols = ['♡', '♥', '🌸', '✨', '💕'];

  for (let i = 0; i < 18; i++) {
    const heart = document.createElement('div');
    const symbol = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
    heart.innerText = symbol;
    heart.className = "absolute text-primaryRose/30 pointer-events-none select-none";

    const size = Math.random() * 16 + 12;
    const left = Math.random() * 100;
    const duration = Math.random() * 8 + 7;
    const delay = Math.random() * 5;

    heart.style.left = `${left}vw`;
    heart.style.bottom = `-50px`;
    heart.style.fontSize = `${size}px`;
    heart.style.animation = `floatParticle ${duration}s linear infinite`;
    heart.style.animationDelay = `${delay}s`;

    container.appendChild(heart);
  }
}

// --- Confetti Celebration Helper ---
function triggerConfetti(intensity = 0.5) {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: Math.floor(70 * intensity),
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#D66B8A', '#F5D5DF', '#922E50', '#ffffff', '#FFD166']
    });
  }
}

// On Load Initialization
window.addEventListener('DOMContentLoaded', () => {
  createAmbientHearts();
  lucide.createIcons();
  loadSavedSoundtrack();
  updateMusicPlayerUI();
});
