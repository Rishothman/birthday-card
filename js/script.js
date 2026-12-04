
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

const promiseData = [
  "I wish to grow old with you.",
  "I wish to celebrate every birthday together.",
  "I wish to achieve our dreams side by side.",
  "I wish to travel the world with you.",
  "I wish to turn our little dreams into reality.",
  "I wish to create a lifetime of beautiful memories.",
  "I wish to build a happy little family with you.",
  "I wish our forever never came to an end."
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

  for (let i = 1; i <= 5; i++) {
    const pageEl = document.getElementById(`page-${i}`);
    if (pageEl) {
      pageEl.classList.add('hidden');
      pageEl.classList.remove('flex');
    }
  }

  const activeEl = document.getElementById(`page-${pageNumber}`);
  if (activeEl) {
    activeEl.classList.remove('hidden');
    activeEl.classList.add('flex');
  }

  currentPage = pageNumber;

  document.getElementById('current-step-display').innerText = `0${pageNumber}`;
  document.getElementById('journey-progress-bar').style.width = `${pageNumber * 20}%`;

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (pageNumber === 5) {
    triggerConfetti(0.4);
  }
}

// --- Page 01: Password Verification with Spidey Eyes Animation ---
function verifyPassword() {
  const input = document.getElementById('secret-password-input');
  const feedback = document.getElementById('password-feedback');
  const feedbackText = document.getElementById('feedback-text');
  const passwordBox = document.getElementById('password-box');
  const lockIcon = document.getElementById('lock-icon');
  const lockContainer = document.getElementById('lock-icon-container');
  const eyeLeft = document.getElementById('spider-eye-left');
  const eyeRight = document.getElementById('spider-eye-right');

  const val = input.value.trim();
  const isValid = val === '0920';

  if (isValid) {
    // Success State
    feedback.className = "min-h-[28px] text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-cyan-300 opacity-100 font-mono";
    feedbackText.innerHTML = "SPIDER-SENSE TINGLING! Access Granted! 🕷️ ♡";

    // Spider Eye Unlock Animation (Glows neon green / cyan)
    lockContainer.classList.remove('spidey-pulse-glow');
    lockContainer.classList.add('scale-110', 'border-cyan-400', 'shadow-[0_0_35px_#38bdf8]');
    eyeLeft.classList.add('bg-cyan-300', 'shadow-[0_0_15px_#38bdf8]');
    eyeRight.classList.add('bg-cyan-300', 'shadow-[0_0_15px_#38bdf8]');

    lockIcon.setAttribute('data-lucide', 'lock-keyhole-open');
    lockIcon.classList.add('text-cyan-300');
    lucide.createIcons();

    triggerConfetti(0.5);

    if (!isMusicPlaying) {
      playAudio();
    }

    setTimeout(() => {
      goToPage(2);
    }, 1100);

  } else {
    feedback.className = "min-h-[28px] text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-red-400 opacity-100 font-mono";
    feedbackText.innerText = "ACCESS DENIED! Did you forget our bond code? 😭";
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
    title = `Superhero Gratitude #${id}`;
    catBadge = "Heroic Thank You";
    openedThankYouGifts.add(id);

    const box = document.getElementById(`ty-box-${id}`);
    if (box) {
      box.querySelector('.status-badge').classList.remove('opacity-0');
      box.classList.add('bg-slate-900', 'border-cyan-400');
    }
    document.getElementById('page2-counter').innerText = `${openedThankYouGifts.size} of 7 capsules opened`;

  } else {
    data = sorryMessages.find(m => m.id === id);
    title = `Heartfelt Apology #${id}`;
    catBadge = "Apology From Heart";
    openedSorryGifts.add(id);

    const box = document.getElementById(`sorry-box-${id}`);
    if (box) {
      box.querySelector('.status-badge').classList.remove('opacity-0');
      box.classList.add('bg-slate-900', 'border-spideyRed');
    }
    document.getElementById('page3-counter').innerText = `${openedSorryGifts.size} of 6 apologies read`;
  }

  document.getElementById('modal-category-badge').innerText = catBadge;
  document.getElementById('modal-num-badge').innerText = `Capsule #${id}`;
  document.getElementById('modal-title').innerText = title;
  document.getElementById('modal-message-body').innerText = `"${data.text}"`;

  const modal = document.getElementById('message-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  modal.querySelector('.comic-glass').classList.remove('scale-95');
  modal.querySelector('.comic-glass').classList.add('scale-100');

  triggerConfetti(0.2);
}

function closeModal() {
  const modal = document.getElementById('message-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
  modal.querySelector('.comic-glass').classList.add('scale-95');
  modal.querySelector('.comic-glass').classList.remove('scale-100');
}

// --- Page 04: Our 8 Promises Slider ---
function updateGalleryUI() {
  const caption = document.getElementById('gallery-main-caption');
  const date = document.getElementById('gallery-main-date');
  const number = document.getElementById('promise-number');
  caption.classList.remove('promise-text-animate');
  void caption.offsetWidth;
  caption.innerText = promiseData[currentGalleryIndex];
  caption.classList.add('promise-text-animate');
  date.innerText = "A promise from my heart, forever. ♡";
  number.innerText = `Promise ${String(currentGalleryIndex + 1).padStart(2, '0')} of 08`;

  const dots = document.getElementById('gallery-dots').querySelectorAll('button');
  dots.forEach((dot, idx) => {
    if (idx === currentGalleryIndex) {
      dot.className = "w-4 h-2.5 rounded-full bg-spideyRed transition-all";
      dot.setAttribute('aria-current', 'true');
    } else {
      dot.className = "w-2.5 h-2.5 rounded-full bg-slate-700 hover:bg-slate-500 transition-all";
      dot.removeAttribute('aria-current');
    }
  });
}

function nextPhoto() {
  currentGalleryIndex = (currentGalleryIndex + 1) % promiseData.length;
  updateGalleryUI();
}

function prevPhoto() {
  currentGalleryIndex = (currentGalleryIndex - 1 + promiseData.length) % promiseData.length;
  updateGalleryUI();
}

function setPhoto(idx) {
  if (idx < 0 || idx >= promiseData.length) return;
  currentGalleryIndex = idx;
  updateGalleryUI();
}

function openPhotoPreview() {
  const modal = document.getElementById('photo-preview-modal');
  const img = document.getElementById('modal-full-img');
  const caption = document.getElementById('modal-full-caption');
  img.src = document.getElementById('gallery-main-img').src;
  caption.innerText = promiseData[currentGalleryIndex];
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
    flames.forEach(f => {
      f.classList.remove('flickering-flame');
      f.style.opacity = '0';
      f.style.transition = 'all 0.5s ease-out';
    });

    candlesExtinguished = true;
    btnText.innerText = "Wish Made! Relight Candles ✨🕷️";
    btn.classList.add('border-emerald-400', 'text-emerald-400');

    triggerConfetti(1.2);
  } else {
    flames.forEach(f => {
      f.classList.add('flickering-flame');
      f.style.opacity = '1';
    });
    candlesExtinguished = false;
    btnText.innerText = "Make a Wish & Blow Candles 🎂🕸️";
    btn.classList.remove('border-emerald-400', 'text-emerald-400');
  }
}

function openLetterModal() {
  const modal = document.getElementById('letter-modal');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  modal.querySelector('.comic-glass').classList.remove('scale-95');
  modal.querySelector('.comic-glass').classList.add('scale-100');
  triggerConfetti(0.4);
}

function closeLetterModal() {
  const modal = document.getElementById('letter-modal');
  modal.classList.add('opacity-0', 'pointer-events-none');
  modal.querySelector('.comic-glass').classList.add('scale-95');
  modal.querySelector('.comic-glass').classList.remove('scale-100');
}


// ==============================================================
// MUSIC PLAYER — YouTube links, direct audio URLs and local files
// ==============================================================

let isMusicPlaying = false;
let currentTrackType = '';
let youtubeVideoId = '';
let customAudioSourceUrl = '';
let localAudioObjectUrl = '';
let currentVolume = 0.75;
let isMuted = false;

const musicAudio = document.getElementById('romantic-audio');
const youtubeWrap = document.getElementById('youtube-player-wrap');
const youtubeFrame = document.getElementById('youtube-player');

// Extract YouTube video ID
function extractYouTubeVideoId(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');

    if (host === 'youtu.be') {
      return url.pathname.split('/').filter(Boolean)[0] || '';
    }

    if (
      ['youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)
    ) {
      if (url.pathname === '/watch') {
        return url.searchParams.get('v') || '';
      }

      const parts = url.pathname.split('/').filter(Boolean);

      if (['embed', 'shorts', 'live'].includes(parts[0])) {
        return parts[1] || '';
      }
    }
  } catch (error) {
    console.warn('Invalid YouTube URL:', error);
  }

  return '';
}

// Show feedback message
function showAudioLinkFeedback(message, success = false) {
  const feedback = document.getElementById('audio-link-feedback');

  if (!feedback) return;

  feedback.textContent = message;

  feedback.classList.remove(
    'hidden',
    'text-rose-300',
    'text-cyan-300'
  );

  feedback.classList.add(
    success ? 'text-cyan-300' : 'text-rose-300'
  );
}

// Send commands to YouTube iframe
function postYouTubeCommand(func, args = []) {
  if (!youtubeFrame || !youtubeFrame.contentWindow) return;

  youtubeFrame.contentWindow.postMessage(
    JSON.stringify({
      event: 'command',
      func,
      args
    }),
    'https://www.youtube.com'
  );
}

// Update music labels
function setMusicTrackLabels(title, subtitle, badge) {
  document.getElementById('player-track-name').textContent = title;
  document.getElementById('player-track-sub').textContent = subtitle;
  document.getElementById('audio-type-badge').textContent = badge;
}

// Stop current music
function stopCurrentMusic() {
  if (musicAudio) {
    musicAudio.pause();
  }

  if (youtubeVideoId) {
    postYouTubeCommand('pauseVideo');
  }

  isMusicPlaying = false;
  updateMusicPlayerUI();
}

// Apply YouTube or direct audio URL
function applyCustomAudioUrl() {
  const input = document.getElementById('custom-audio-url');
  const value = input.value.trim();

  if (!value) {
    showAudioLinkFeedback(
      'Please paste a YouTube link or a direct audio-file URL.'
    );
    return;
  }

  let parsed;

  try {
    parsed = new URL(value);
  } catch (error) {
    showAudioLinkFeedback(
      'Please enter a complete valid URL beginning with https://'
    );
    return;
  }

  if (!['https:', 'http:'].includes(parsed.protocol)) {
    showAudioLinkFeedback('Please use an HTTP or HTTPS link.');
    return;
  }

  stopCurrentMusic();

  youtubeVideoId = extractYouTubeVideoId(value);
  customAudioSourceUrl = value;

  // YOUTUBE MUSIC
  if (youtubeVideoId) {
    currentTrackType = 'youtube';

    musicAudio.pause();
    musicAudio.removeAttribute('src');
    musicAudio.load();

    youtubeWrap.classList.remove('hidden');

    const embedUrl =
      `https://www.youtube.com/embed/${encodeURIComponent(youtubeVideoId)}` +
      '?enablejsapi=1&autoplay=1&controls=1&playsinline=1&rel=0' +
      `&loop=1&playlist=${encodeURIComponent(youtubeVideoId)}`;

    youtubeFrame.src = embedUrl;

    setMusicTrackLabels(
      'Our YouTube Soundtrack ♡',
      'Playing from YouTube',
      'YouTube'
    );

    showAudioLinkFeedback(
      'YouTube link added. Use the visible YouTube player to start playback if it does not autoplay.',
      true
    );

    isMusicPlaying = true;
    updateMusicPlayerUI();

  } else {

    // DIRECT AUDIO URL
    currentTrackType = 'audio';

    youtubeWrap.classList.add('hidden');
    youtubeFrame.src = 'about:blank';

    musicAudio.src = value;
    musicAudio.volume = isMuted ? 0 : currentVolume;

    setMusicTrackLabels(
      'Our Chosen Track ♡',
      'Direct audio stream',
      'Audio URL'
    );

    musicAudio.play()
      .then(() => {
        isMusicPlaying = true;
        updateMusicPlayerUI();

        showAudioLinkFeedback(
          'Your audio link is playing.',
          true
        );
      })
      .catch(() => {
        isMusicPlaying = false;
        updateMusicPlayerUI();

        showAudioLinkFeedback(
          'This link is not a playable direct audio file. Try a public MP3, WAV or supported audio URL.'
        );
      });
  }

  triggerConfetti(0.2);
}

// Upload music from computer
function handleAudioFileUpload(event) {
  const file = event.target.files && event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith('audio/')) {
    showAudioLinkFeedback('Please choose an audio file.');
    return;
  }

  stopCurrentMusic();

  youtubeVideoId = '';
  currentTrackType = 'audio';

  youtubeWrap.classList.add('hidden');
  youtubeFrame.src = 'about:blank';

  if (localAudioObjectUrl) {
    URL.revokeObjectURL(localAudioObjectUrl);
  }

  localAudioObjectUrl = URL.createObjectURL(file);
  customAudioSourceUrl = localAudioObjectUrl;

  musicAudio.src = localAudioObjectUrl;
  musicAudio.volume = isMuted ? 0 : currentVolume;

  setMusicTrackLabels(
    file.name.replace(/\.[^/.]+$/, ''),
    'Local uploaded audio',
    'Local File'
  );

  musicAudio.play()
    .then(() => {
      isMusicPlaying = true;
      updateMusicPlayerUI();

      showAudioLinkFeedback(
        'Your selected audio file is playing.',
        true
      );
    })
    .catch(() => {
      showAudioLinkFeedback(
        'The selected audio file could not be played.'
      );
    });

  triggerConfetti(0.3);
}

// Play music
function playAudio() {

  // YouTube
  if (currentTrackType === 'youtube' && youtubeVideoId) {
    youtubeWrap.classList.remove('hidden');

    postYouTubeCommand('playVideo');

    postYouTubeCommand('setVolume', [
      isMuted ? 0 : Math.round(currentVolume * 100)
    ]);

    isMusicPlaying = true;
    updateMusicPlayerUI();

    return;
  }

  // Direct audio or uploaded file
  if (currentTrackType === 'audio' && musicAudio && musicAudio.src) {
    musicAudio.volume = isMuted ? 0 : currentVolume;

    musicAudio.play()
      .then(() => {
        isMusicPlaying = true;
        updateMusicPlayerUI();
      })
      .catch(() => {
        isMusicPlaying = false;
        updateMusicPlayerUI();

        showAudioLinkFeedback(
          'The audio could not be played. Check the link or file.'
        );
      });

    return;
  }

  showAudioLinkFeedback(
    'Paste a YouTube/direct audio link or select an audio file first.'
  );
}

// Pause music
function pauseAudio() {
  if (currentTrackType === 'youtube') {
    postYouTubeCommand('pauseVideo');
  }

  if (musicAudio) {
    musicAudio.pause();
  }

  isMusicPlaying = false;
  updateMusicPlayerUI();
}

// Play / Pause toggle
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

// Change volume
function changeVolume(value) {
  currentVolume = Math.max(
    0,
    Math.min(1, Number.parseFloat(value) || 0)
  );

  document.getElementById('volume-value-text').textContent =
    `${Math.round(currentVolume * 100)}%`;

  if (musicAudio) {
    musicAudio.volume = isMuted ? 0 : currentVolume;
  }

  if (currentTrackType === 'youtube') {
    postYouTubeCommand('setVolume', [
      isMuted ? 0 : Math.round(currentVolume * 100)
    ]);
  }
}

// Mute / Unmute
function toggleMute() {
  isMuted = !isMuted;

  const icon = document.getElementById('volume-icon');

  icon.setAttribute(
    'data-lucide',
    isMuted ? 'volume-x' : 'volume-2'
  );

  if (musicAudio) {
    musicAudio.volume = isMuted ? 0 : currentVolume;
  }

  if (currentTrackType === 'youtube') {
    postYouTubeCommand('setVolume', [
      isMuted ? 0 : Math.round(currentVolume * 100)
    ]);
  }

  lucide.createIcons();
}

// Save soundtrack
function saveAsOurSoundtrack() {
  try {
    if (
      !customAudioSourceUrl ||
      !['youtube', 'audio'].includes(currentTrackType)
    ) {
      showAudioLinkFeedback(
        'Add a YouTube or direct audio link before saving.'
      );
      return;
    }

    // Local uploaded files cannot be saved after refresh
    const isWebUrl = /^https?:\/\//i.test(customAudioSourceUrl);

    if (!isWebUrl) {
      showAudioLinkFeedback(
        'Local files work for this visit only. Paste a web link to save it.'
      );
      return;
    }

    localStorage.setItem(
      'thirishan_soundtrack_choice',
      JSON.stringify({
        trackType: currentTrackType,
        customUrl: customAudioSourceUrl,
        volume: currentVolume
      })
    );

    const hint = document.getElementById('soundtrack-save-hint');

    hint.textContent =
      "Saved as Thirishan's official Spidey soundtrack! ♡";

    hint.classList.add('text-cyan-400', 'font-semibold');

    triggerConfetti(0.4);

    setTimeout(closeMusicModal, 800);

  } catch (error) {
    console.error('Could not save soundtrack:', error);

    showAudioLinkFeedback(
      'Could not save the soundtrack in this browser.'
    );
  }
}

// Load previously saved soundtrack
function loadSavedSoundtrack() {
  try {
    const saved = localStorage.getItem(
      'thirishan_soundtrack_choice'
    );

    if (!saved) return;

    const config = JSON.parse(saved);

    if (config.customUrl) {
      document.getElementById('custom-audio-url').value =
        config.customUrl;

      customAudioSourceUrl = config.customUrl;

      youtubeVideoId = extractYouTubeVideoId(
        config.customUrl
      );

      currentTrackType = youtubeVideoId
        ? 'youtube'
        : 'audio';

      setMusicTrackLabels(
        youtubeVideoId
          ? 'Our YouTube Soundtrack ♡'
          : 'Our Chosen Track ♡',

        youtubeVideoId
          ? 'Saved YouTube soundtrack'
          : 'Saved direct audio link',

        youtubeVideoId
          ? 'YouTube'
          : 'Audio URL'
      );
    }

    if (typeof config.volume === 'number') {
      currentVolume = Math.max(
        0,
        Math.min(1, config.volume)
      );

      document.getElementById('volume-slider').value =
        currentVolume;

      changeVolume(currentVolume);
    }

  } catch (error) {
    console.warn(
      'Could not load saved soundtrack:',
      error
    );
  }
}

// Update music player UI
function updateMusicPlayerUI() {
  const discIcon = document.getElementById('music-disc-icon');
  const statusText = document.getElementById('music-status-text');
  const navEq = document.getElementById('nav-eq-bars');
  const modalVinyl = document.getElementById('modal-vinyl-disc');
  const modalPlayIcon = document.getElementById('modal-play-icon');
  const modalPlayBtnText = document.getElementById('modal-play-btn-text');
  const modalEqWave = document.getElementById('modal-eq-wave');

  if (isMusicPlaying) {
    statusText.textContent = 'Spidey Beat ♫';

    discIcon.classList.add('animate-spin');

    navEq.classList.remove('hidden');
    navEq.classList.add('flex');

    modalVinyl.classList.add('animate-spin');

    modalPlayIcon.setAttribute('data-lucide', 'pause');
    modalPlayBtnText.textContent = 'Pause';

    modalEqWave.classList.remove('opacity-40');

  } else {
    statusText.textContent = 'Spidey Soundtrack ♫';

    discIcon.classList.remove('animate-spin');

    navEq.classList.add('hidden');
    navEq.classList.remove('flex');

    modalVinyl.classList.remove('animate-spin');

    modalPlayIcon.setAttribute('data-lucide', 'play');
    modalPlayBtnText.textContent = 'Play';

    modalEqWave.classList.add('opacity-40');
  }

  lucide.createIcons();
}

// Open music modal
function openMusicModal() {
  const modal = document.getElementById('music-modal');

  modal.classList.remove(
    'opacity-0',
    'pointer-events-none'
  );

  const card = modal.querySelector('.comic-glass');

  card.classList.remove('scale-95');
  card.classList.add('scale-100');
}

// Close music modal
function closeMusicModal() {
  const modal = document.getElementById('music-modal');

  modal.classList.add(
    'opacity-0',
    'pointer-events-none'
  );

  const card = modal.querySelector('.comic-glass');

  card.classList.add('scale-95');
  card.classList.remove('scale-100');
}

// Close modal when clicking outside the music card
document.getElementById('music-modal').addEventListener(
  'click',
  (event) => {
    if (event.target.id === 'music-modal') {
      closeMusicModal();
    }
  }
);

// Audio events
musicAudio.addEventListener('play', () => {
  if (currentTrackType === 'audio') {
    isMusicPlaying = true;
    updateMusicPlayerUI();
  }
});

musicAudio.addEventListener('pause', () => {
  if (currentTrackType === 'audio') {
    isMusicPlaying = false;
    updateMusicPlayerUI();
  }
});

musicAudio.addEventListener('ended', () => {
  isMusicPlaying = false;
  updateMusicPlayerUI();
});

// Load saved soundtrack when the page starts
loadSavedSoundtrack();

// --- Floating Ambient Spidey Web & Spark Particles Generator ---
function createAmbientSpideyParticles() {
  const container = document.getElementById('particles-container');
  const spideySymbols = ['🕸️', '🕷️', '✨', '⚡', '❤️', '🕷️'];

  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    const symbol = spideySymbols[Math.floor(Math.random() * spideySymbols.length)];
    p.innerText = symbol;
    p.className = "absolute text-spideyRed/40 pointer-events-none select-none drop-shadow-[0_0_8px_rgba(226,54,54,0.4)]";

    const size = Math.random() * 16 + 14;
    const left = Math.random() * 100;
    const duration = Math.random() * 8 + 7;
    const delay = Math.random() * 5;

    p.style.left = `${left}vw`;
    p.style.bottom = `-50px`;
    p.style.fontSize = `${size}px`;
    p.style.animation = `floatParticle ${duration}s linear infinite`;
    p.style.animationDelay = `${delay}s`;

    container.appendChild(p);
  }
}

// --- Confetti Celebration Helper with Spidey Red, Cyan and Gold ---
function triggerConfetti(intensity = 0.5) {
  if (typeof confetti === 'function') {
    confetti({
      particleCount: Math.floor(80 * intensity),
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#E23636', '#38BDF8', '#1D4ED8', '#ffffff', '#FFD166']
    });
  }
}

// On Load Initialization
window.addEventListener('DOMContentLoaded', () => {
  createAmbientSpideyParticles();
  lucide.createIcons();
  loadSavedSoundtrack();
  updateMusicPlayerUI();
});

