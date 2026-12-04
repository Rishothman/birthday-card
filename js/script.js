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

  const stepEl = document.getElementById('current-step-display');
  const progressEl = document.getElementById('journey-progress-bar');
  if (stepEl) stepEl.innerText = `0${pageNumber}`;
  if (progressEl) progressEl.style.width = `${pageNumber * 20}%`;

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

  const val = input ? input.value.trim() : '';
  const isValid = val === '0920';

  if (isValid) {
    if (feedback) {
      feedback.className = "min-h-[28px] text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-cyan-300 opacity-100 font-mono";
    }
    if (feedbackText) {
      feedbackText.innerHTML = "SPIDER-SENSE TINGLING! Access Granted! 🕷️ ♡";
    }

    if (lockContainer) {
      lockContainer.classList.remove('spidey-pulse-glow');
      lockContainer.classList.add('scale-110', 'border-cyan-400', 'shadow-[0_0_35px_#38bdf8]');
    }
    if (eyeLeft) eyeLeft.classList.add('bg-cyan-300', 'shadow-[0_0_15px_#38bdf8]');
    if (eyeRight) eyeRight.classList.add('bg-cyan-300', 'shadow-[0_0_15px_#38bdf8]');

    if (lockIcon) {
      lockIcon.setAttribute('data-lucide', 'lock-keyhole-open');
      lockIcon.classList.add('text-cyan-300');
      lucide.createIcons();
    }

    triggerConfetti(0.5);

    if (!isMusicPlaying) {
      playAudio();
    }

    setTimeout(() => {
      goToPage(2);
    }, 1100);
  } else {
    playTone(220, 0.14, 'sawtooth');
    if (feedback) {
      feedback.className = "min-h-[28px] text-xs font-bold flex items-center justify-center gap-1.5 transition-all text-red-400 opacity-100 font-mono";
    }
    if (feedbackText) {
      feedbackText.innerText = "ACCESS DENIED! Did you forget our bond code? 😭";
    }
    if (passwordBox) {
      passwordBox.classList.add('shake-anim');
      setTimeout(() => {
        passwordBox.classList.remove('shake-anim');
      }, 600);
    }
  }
}

function togglePasswordVisibility() {
  const input = document.getElementById('secret-password-input');
  const eyeIcon = document.getElementById('eye-icon');
  if (!input) return;

  if (input.type === 'password') {
    input.type = 'text';
    if (eyeIcon) eyeIcon.setAttribute('data-lucide', 'eye-off');
  } else {
    input.type = 'password';
    if (eyeIcon) eyeIcon.setAttribute('data-lucide', 'eye');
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
      const badge = box.querySelector('.status-badge');
      if (badge) badge.classList.remove('opacity-0');
      box.classList.add('bg-slate-900', 'border-cyan-400');
    }
    const counter = document.getElementById('page2-counter');
    if (counter) counter.innerText = `${openedThankYouGifts.size} of 7 capsules opened`;
  } else {
    data = sorryMessages.find(m => m.id === id);
    title = `Heartfelt Apology #${id}`;
    catBadge = "Apology From Heart";
    openedSorryGifts.add(id);

    const box = document.getElementById(`sorry-box-${id}`);
    if (box) {
      const badge = box.querySelector('.status-badge');
      if (badge) badge.classList.remove('opacity-0');
      box.classList.add('bg-slate-900', 'border-spideyRed');
    }
    const counter = document.getElementById('page3-counter');
    if (counter) counter.innerText = `${openedSorryGifts.size} of 6 apologies read`;
  }

  if (!data) return;

  const catEl = document.getElementById('modal-category-badge');
  const numEl = document.getElementById('modal-num-badge');
  const titleEl = document.getElementById('modal-title');
  const bodyEl = document.getElementById('modal-message-body');
  if (catEl) catEl.innerText = catBadge;
  if (numEl) numEl.innerText = `Capsule #${id}`;
  if (titleEl) titleEl.innerText = title;
  if (bodyEl) bodyEl.innerText = `"${data.text}"`;

  const modal = document.getElementById('message-modal');
  if (modal) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    const glass = modal.querySelector('.comic-glass');
    if (glass) {
      glass.classList.remove('scale-95');
      glass.classList.add('scale-100');
    }
  }

  triggerConfetti(0.2);
}

function closeModal() {
  const modal = document.getElementById('message-modal');
  if (!modal) return;
  modal.classList.add('opacity-0', 'pointer-events-none');
  const glass = modal.querySelector('.comic-glass');
  if (glass) {
    glass.classList.add('scale-95');
    glass.classList.remove('scale-100');
  }
}

// --- Page 04: Our 8 Promises Slider ---
function updateGalleryUI() {
  const caption = document.getElementById('gallery-main-caption');
  const date = document.getElementById('gallery-main-date');
  const number = document.getElementById('promise-number');

  if (caption) {
    caption.classList.remove('promise-text-animate');
    void caption.offsetWidth;
    caption.innerText = promiseData[currentGalleryIndex];
    caption.classList.add('promise-text-animate');
  }
  if (date) date.innerText = "A promise from my heart, forever. ♡";
  if (number) number.innerText = `Promise ${String(currentGalleryIndex + 1).padStart(2, '0')} of 08`;

  const dotsContainer = document.getElementById('gallery-dots');
  if (dotsContainer) {
    const dots = dotsContainer.querySelectorAll('button');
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
  const mainImg = document.getElementById('gallery-main-img');
  const caption = document.getElementById('modal-full-caption');
  if (img && mainImg) img.src = mainImg.src;
  if (caption) caption.innerText = promiseData[currentGalleryIndex];
  if (modal) modal.classList.remove('opacity-0', 'pointer-events-none');
}

function closePhotoPreview() {
  const modal = document.getElementById('photo-preview-modal');
  if (modal) modal.classList.add('opacity-0', 'pointer-events-none');
}

// --- Page 05: Cake & Candle Blowing ---
function blowCandles() {
  const flames = [
    document.getElementById('flame-1'),
    document.getElementById('flame-2'),
    document.getElementById('flame-3')
  ];
  const btn = document.getElementById('blow-candles-btn');
  const btnText = document.getElementById('blow-btn-text');

  if (!candlesExtinguished) {
    flames.forEach(f => {
      if (!f) return;
      f.classList.remove('flickering-flame');
      f.style.opacity = '0';
      f.style.transition = 'all 0.5s ease-out';
    });

    candlesExtinguished = true;
    if (btnText) btnText.innerText = "Wish Made! Relight Candles ✨🕷️";
    if (btn) btn.classList.add('border-emerald-400', 'text-emerald-400');

    triggerConfetti(1.2);
  } else {
    flames.forEach(f => {
      if (!f) return;
      f.classList.add('flickering-flame');
      f.style.opacity = '1';
    });
    candlesExtinguished = false;
    if (btnText) btnText.innerText = "Make a Wish & Blow Candles 🎂🕸️";
    if (btn) btn.classList.remove('border-emerald-400', 'text-emerald-400');
  }
}

function openLetterModal() {
  const modal = document.getElementById('letter-modal');
  if (!modal) return;
  modal.classList.remove('opacity-0', 'pointer-events-none');
  const glass = modal.querySelector('.comic-glass');
  if (glass) {
    glass.classList.remove('scale-95');
    glass.classList.add('scale-100');
  }
  triggerConfetti(0.4);
}

function closeLetterModal() {
  const modal = document.getElementById('letter-modal');
  if (!modal) return;
  modal.classList.add('opacity-0', 'pointer-events-none');
  const glass = modal.querySelector('.comic-glass');
  if (glass) {
    glass.classList.add('scale-95');
    glass.classList.remove('scale-100');
  }
}

// ==============================================================
// MUSIC PLAYER — YouTube + Direct Audio + Local Files + SFX
// ==============================================================

const DEFAULT_TRACK = {
  type: 'audio',
  url: './audio/soundtrack.mp3',
  title: 'Our Special Song ♡',
  subtitle: 'Our Personal MP3 Soundtrack'
};

let isMusicPlaying = false;
let currentTrackType = '';
let youtubeVideoId = '';
let customAudioSourceUrl = '';
let localAudioObjectUrl = '';
let currentVolume = 0.75;
let isMuted = false;

let musicAudio = null;
let youtubeWrap = null;
let youtubeFrame = null;

// Lightweight Web Audio API sound effect for clicks/unlocks
let sfxCtx = null;
function playTone(freq = 600, duration = 0.08, type = 'sine') {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sfxCtx) sfxCtx = new AudioCtx();
    if (sfxCtx.state === 'suspended') sfxCtx.resume();

    const osc = sfxCtx.createOscillator();
    const gain = sfxCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, sfxCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, sfxCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(sfxCtx.destination);
    osc.start();
    osc.stop(sfxCtx.currentTime + duration);
  } catch (e) {}
}

function extractYouTubeVideoId(rawUrl) {
  try {
    const url = new URL(rawUrl);
    const host = url.hostname.replace(/^www\./, '').replace(/^m\./, '');
    if (host === 'youtu.be') return url.pathname.split('/').filter(Boolean)[0] || '';
    if (['youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)) {
      if (url.pathname === '/watch') return url.searchParams.get('v') || '';
      const parts = url.pathname.split('/').filter(Boolean);
      if (['embed', 'shorts', 'live'].includes(parts[0])) return parts[1] || '';
    }
  } catch (error) {}
  return '';
}

function buildYouTubeEmbedUrl(videoId, autoplay = 1) {
  const originParam =
    window.location.origin && window.location.origin !== 'null'
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : '';
  return (
    `https://www.youtube.com/embed/${encodeURIComponent(videoId)}` +
    `?enablejsapi=1&autoplay=${autoplay}&controls=1&playsinline=1&rel=0` +
    `&loop=1&playlist=${encodeURIComponent(videoId)}${originParam}`
  );
}

function showAudioLinkFeedback(message, success = false) {
  const feedback = document.getElementById('audio-link-feedback');
  if (!feedback) return;
  feedback.textContent = message;
  feedback.classList.remove('hidden', 'text-rose-300', 'text-cyan-300');
  feedback.classList.add(success ? 'text-cyan-300' : 'text-rose-300');
}

function postYouTubeCommand(func, args = []) {
  if (!youtubeFrame || !youtubeFrame.contentWindow) return;
  youtubeFrame.contentWindow.postMessage(
    JSON.stringify({ event: 'command', func, args }),
    '*'
  );
}

function setMusicTrackLabels(title, subtitle, badge) {
  const nameEl = document.getElementById('player-track-name');
  const subEl = document.getElementById('player-track-sub');
  const badgeEl = document.getElementById('audio-type-badge');
  if (nameEl) nameEl.textContent = title;
  if (subEl) subEl.textContent = subtitle;
  if (badgeEl) badgeEl.textContent = badge;
}

function stopCurrentMusic() {
  if (musicAudio) musicAudio.pause();
  if (youtubeVideoId) postYouTubeCommand('pauseVideo');
  isMusicPlaying = false;
  updateMusicPlayerUI();
}

function applyCustomAudioUrl() {
  const input = document.getElementById('custom-audio-url');
  const value = input ? input.value.trim() : '';

  if (!value) {
    showAudioLinkFeedback('Please paste a YouTube link or a direct audio-file URL.');
    return;
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch (error) {
    showAudioLinkFeedback('Please enter a complete valid URL beginning with https://');
    return;
  }

  if (!['https:', 'http:'].includes(parsed.protocol)) {
    showAudioLinkFeedback('Please use an HTTP or HTTPS link.');
    return;
  }

  stopCurrentMusic();
  youtubeVideoId = extractYouTubeVideoId(value);
  customAudioSourceUrl = value;

  if (youtubeVideoId) {
    currentTrackType = 'youtube';
    if (musicAudio) {
      musicAudio.pause();
      musicAudio.removeAttribute('src');
      musicAudio.load();
    }
    if (youtubeWrap) youtubeWrap.classList.remove('hidden');
    if (youtubeFrame) {
      const targetVolume = isMuted ? 0 : Math.round(currentVolume * 100);
      youtubeFrame.onload = () => {
        if (!isMuted) postYouTubeCommand('unMute');
        postYouTubeCommand('setVolume', [targetVolume]);
        postYouTubeCommand('playVideo');
      };
      youtubeFrame.src = buildYouTubeEmbedUrl(youtubeVideoId, 1);
    }

    setMusicTrackLabels('Our YouTube Soundtrack ♡', 'Playing from YouTube', 'YouTube');
    showAudioLinkFeedback('YouTube link loaded! If it pauses, tap Play inside the video box.', true);
    isMusicPlaying = true;
    updateMusicPlayerUI();
  } else {
    currentTrackType = 'audio';
    if (youtubeWrap) youtubeWrap.classList.add('hidden');
    if (youtubeFrame) youtubeFrame.src = 'about:blank';

    if (musicAudio) {
      musicAudio.src = value;
      musicAudio.volume = isMuted ? 0 : currentVolume;
      setMusicTrackLabels('Our Chosen Track ♡', 'Direct audio stream', 'Audio URL');

      musicAudio.play()
        .then(() => {
          isMusicPlaying = true;
          updateMusicPlayerUI();
          showAudioLinkFeedback('Your audio link is playing.', true);
        })
        .catch((err) => {
          console.error('Audio play failed:', err);
          isMusicPlaying = false;
          updateMusicPlayerUI();
          showAudioLinkFeedback('Could not play this link. Use a direct .mp3/.wav URL or upload a file.');
        });
    }
  }

  triggerConfetti(0.2);
}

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

  if (youtubeWrap) youtubeWrap.classList.add('hidden');
  if (youtubeFrame) youtubeFrame.src = 'about:blank';

  if (localAudioObjectUrl) URL.revokeObjectURL(localAudioObjectUrl);
  localAudioObjectUrl = URL.createObjectURL(file);
  customAudioSourceUrl = localAudioObjectUrl;

  if (musicAudio) {
    musicAudio.src = localAudioObjectUrl;
    musicAudio.volume = isMuted ? 0 : currentVolume;
    setMusicTrackLabels(file.name.replace(/\.[^/.]+$/, ''), 'Local uploaded audio', 'Local File');

    musicAudio.play()
      .then(() => {
        isMusicPlaying = true;
        updateMusicPlayerUI();
        showAudioLinkFeedback('Your selected audio file is playing.', true);
      })
      .catch(() => {
        showAudioLinkFeedback('The selected audio file could not be played.');
      });
  }

  triggerConfetti(0.3);
}

function playAudio() {
  playTone(620, 0.07);

  if (currentTrackType === 'youtube' && youtubeVideoId) {
    const targetVolume = isMuted ? 0 : Math.round(currentVolume * 100);
    if (youtubeWrap) youtubeWrap.classList.remove('hidden');

    if (youtubeFrame) {
      const needsLoad = !youtubeFrame.src || youtubeFrame.src === 'about:blank';
      if (needsLoad) {
        youtubeFrame.onload = () => {
          if (!isMuted) postYouTubeCommand('unMute');
          postYouTubeCommand('setVolume', [targetVolume]);
          postYouTubeCommand('playVideo');
        };
        youtubeFrame.src = buildYouTubeEmbedUrl(youtubeVideoId, 1);
      } else {
        if (!isMuted) postYouTubeCommand('unMute');
        postYouTubeCommand('setVolume', [targetVolume]);
        postYouTubeCommand('playVideo');
      }
    }

    isMusicPlaying = true;
    updateMusicPlayerUI();
    return;
  }

  if (currentTrackType === 'audio' && musicAudio && musicAudio.src) {
    musicAudio.volume = isMuted ? 0 : currentVolume;
    musicAudio.play()
      .then(() => {
        isMusicPlaying = true;
        updateMusicPlayerUI();
      })
      .catch((err) => {
        console.error('Playback blocked or failed:', err);
        isMusicPlaying = false;
        updateMusicPlayerUI();
        showAudioLinkFeedback('Tap Play again or upload a local MP3 file.');
      });
    return;
  }

  loadDefaultTrack(true);
}

function pauseAudio() {
  playTone(440, 0.07);
  if (currentTrackType === 'youtube') postYouTubeCommand('pauseVideo');
  if (musicAudio) musicAudio.pause();
  isMusicPlaying = false;
  updateMusicPlayerUI();
}

function toggleMusic() {
  if (isMusicPlaying) pauseAudio();
  else playAudio();
}

function togglePlayPauseFromModal() {
  toggleMusic();
}

function changeVolume(value) {
  currentVolume = Math.max(0, Math.min(1, Number.parseFloat(value) || 0));
  const volText = document.getElementById('volume-value-text');
  if (volText) volText.textContent = `${Math.round(currentVolume * 100)}%`;

  if (musicAudio) musicAudio.volume = isMuted ? 0 : currentVolume;
  if (currentTrackType === 'youtube') {
    if (!isMuted && currentVolume > 0) postYouTubeCommand('unMute');
    postYouTubeCommand('setVolume', [isMuted ? 0 : Math.round(currentVolume * 100)]);
  }
}

function toggleMute() {
  isMuted = !isMuted;
  const icon = document.getElementById('volume-icon');
  if (icon) icon.setAttribute('data-lucide', isMuted ? 'volume-x' : 'volume-2');

  if (musicAudio) musicAudio.volume = isMuted ? 0 : currentVolume;
  if (currentTrackType === 'youtube') {
    if (!isMuted) postYouTubeCommand('unMute');
    postYouTubeCommand('setVolume', [isMuted ? 0 : Math.round(currentVolume * 100)]);
  }
  lucide.createIcons();
}

function loadDefaultTrack(autoPlay = false) {
  if (!DEFAULT_TRACK || !DEFAULT_TRACK.url) return;
  customAudioSourceUrl = DEFAULT_TRACK.url;

  if (DEFAULT_TRACK.type === 'youtube') {
    youtubeVideoId = extractYouTubeVideoId(DEFAULT_TRACK.url) || DEFAULT_TRACK.url;
    currentTrackType = 'youtube';
    if (youtubeWrap) youtubeWrap.classList.remove('hidden');
    if (youtubeFrame) {
      if (autoPlay) {
        const targetVolume = isMuted ? 0 : Math.round(currentVolume * 100);
        youtubeFrame.onload = () => {
          if (!isMuted) postYouTubeCommand('unMute');
          postYouTubeCommand('setVolume', [targetVolume]);
          postYouTubeCommand('playVideo');
        };
      } else {
        youtubeFrame.onload = null;
      }
      youtubeFrame.src = buildYouTubeEmbedUrl(youtubeVideoId, autoPlay ? 1 : 0);
    }
    setMusicTrackLabels(DEFAULT_TRACK.title, DEFAULT_TRACK.subtitle, 'YouTube');
    if (autoPlay) {
      isMusicPlaying = true;
      updateMusicPlayerUI();
    }
  } else {
    currentTrackType = 'audio';
    if (musicAudio) {
      musicAudio.src = DEFAULT_TRACK.url;
      musicAudio.volume = isMuted ? 0 : currentVolume;
      setMusicTrackLabels(DEFAULT_TRACK.title, DEFAULT_TRACK.subtitle, 'Default');
      if (autoPlay) {
        musicAudio.play()
          .then(() => {
            isMusicPlaying = true;
            updateMusicPlayerUI();
          })
          .catch(() => {});
      }
    }
  }
}

function saveAsOurSoundtrack() {
  try {
    if (!customAudioSourceUrl || !['youtube', 'audio'].includes(currentTrackType)) {
      showAudioLinkFeedback('Add a YouTube or direct audio link before saving.');
      return;
    }
    if (!/^https?:\/\//i.test(customAudioSourceUrl)) {
      showAudioLinkFeedback('Local files work for this visit only. Paste a web link to save it.');
      return;
    }

    localStorage.setItem(
      'thirishan_soundtrack_choice_v2',
      JSON.stringify({
        trackType: currentTrackType,
        customUrl: customAudioSourceUrl,
        volume: currentVolume
      })
    );

    const hint = document.getElementById('soundtrack-save-hint');
    if (hint) {
      hint.textContent = "Saved as Thirishan's official Spidey soundtrack! ♡";
      hint.classList.add('text-cyan-400', 'font-semibold');
    }
    triggerConfetti(0.4);
    setTimeout(closeMusicModal, 800);
  } catch (error) {
    showAudioLinkFeedback('Could not save the soundtrack in this browser.');
  }
}

function loadSavedSoundtrack() {
  try {
    const saved = localStorage.getItem('thirishan_soundtrack_choice_v2');
    if (!saved) {
      loadDefaultTrack(false);
      return;
    }

    const config = JSON.parse(saved);
    if (typeof config.volume === 'number') {
      currentVolume = Math.max(0, Math.min(1, config.volume));
      const slider = document.getElementById('volume-slider');
      if (slider) slider.value = currentVolume;
      changeVolume(currentVolume);
    }

    if (config.customUrl) {
      const input = document.getElementById('custom-audio-url');
      if (input) input.value = config.customUrl;
      customAudioSourceUrl = config.customUrl;
      youtubeVideoId = extractYouTubeVideoId(config.customUrl);
      currentTrackType = youtubeVideoId ? 'youtube' : 'audio';

      if (currentTrackType === 'youtube') {
        if (youtubeWrap) youtubeWrap.classList.remove('hidden');
        if (youtubeFrame) {
          youtubeFrame.onload = null;
          youtubeFrame.src = buildYouTubeEmbedUrl(youtubeVideoId, 0);
        }
        setMusicTrackLabels('Our YouTube Soundtrack ♡', 'Saved YouTube soundtrack', 'YouTube');
      } else if (musicAudio) {
        musicAudio.src = config.customUrl;
        musicAudio.volume = isMuted ? 0 : currentVolume;
        setMusicTrackLabels('Our Chosen Track ♡', 'Saved direct audio link', 'Audio URL');
      }
    } else {
      loadDefaultTrack(false);
    }
  } catch (error) {
    loadDefaultTrack(false);
  }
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
    if (statusText) statusText.textContent = 'Spidey Beat ♫';
    if (discIcon) discIcon.classList.add('animate-spin');
    if (navEq) {
      navEq.classList.remove('hidden');
      navEq.classList.add('flex');
    }
    if (modalVinyl) modalVinyl.classList.add('animate-spin');
    if (modalPlayIcon) modalPlayIcon.setAttribute('data-lucide', 'pause');
    if (modalPlayBtnText) modalPlayBtnText.textContent = 'Pause';
    if (modalEqWave) modalEqWave.classList.remove('opacity-40');
  } else {
    if (statusText) statusText.textContent = 'Spidey Soundtrack ♫';
    if (discIcon) discIcon.classList.remove('animate-spin');
    if (navEq) {
      navEq.classList.add('hidden');
      navEq.classList.remove('flex');
    }
    if (modalVinyl) modalVinyl.classList.remove('animate-spin');
    if (modalPlayIcon) modalPlayIcon.setAttribute('data-lucide', 'play');
    if (modalPlayBtnText) modalPlayBtnText.textContent = 'Play';
    if (modalEqWave) modalEqWave.classList.add('opacity-40');
  }

  lucide.createIcons();
}

function openMusicModal() {
  const modal = document.getElementById('music-modal');
  if (!modal) return;
  modal.classList.remove('opacity-0', 'pointer-events-none');
  const card = modal.querySelector('.comic-glass');
  if (card) {
    card.classList.remove('scale-95');
    card.classList.add('scale-100');
  }
}

function closeMusicModal() {
  const modal = document.getElementById('music-modal');
  if (!modal) return;
  modal.classList.add('opacity-0', 'pointer-events-none');
  const card = modal.querySelector('.comic-glass');
  if (card) {
    card.classList.add('scale-95');
    card.classList.remove('scale-100');
  }
}

// --- Floating Ambient Spidey Web & Spark Particles Generator ---
function createAmbientSpideyParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;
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
  musicAudio = document.getElementById('romantic-audio');
  youtubeWrap = document.getElementById('youtube-player-wrap');
  youtubeFrame = document.getElementById('youtube-player');

  const musicModal = document.getElementById('music-modal');
  if (musicModal) {
    musicModal.addEventListener('click', (event) => {
      if (event.target.id === 'music-modal') {
        closeMusicModal();
      }
    });
  }

  if (musicAudio) {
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
  }

  createAmbientSpideyParticles();
  lucide.createIcons();
  loadSavedSoundtrack();
  updateMusicPlayerUI();
});