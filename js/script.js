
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
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXY7Bqoj9RJyzVCL7GzAmeoIe0TG-xsjH2fXZSWvDR4Gijw1KHtQx7eb9G7kkuJlXYfXvJanNQNZusxW6jD79P26HP97eADo4ZWO95bAuXofwQLC97V5b500hhfGGEmZnT9rRYZCs534sXoAzRTW2YiIwdrHwDNp-aufFLVm9KB7hZnumORkGRsX0M1jIuhAu_IPU_9Y342B7w0XN6r5VKKXA3-t02TjwKRnCPvg",
        caption: "The day our hearts aligned",
        date: "Sunset walk by the coast"
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMyvuqm-Ne_-oab0-omTMYTYgfbF1FS4VJDGXf-BUUO8ceVLGKVZ6G8YoHmkn1Ol5pjLsEVzEOlnpA0U5KqZXpVikPBmxpUCYTWO0wePc7VVsPOvYf4Bt5olEa2OokZZgWS0tgh2YeINBXk21D4EXvwNz1IRmi2w5bCbVGRGOl8fsoXTAWhN4siMa4L4Wza3QEu0pi-MCFnYbFo97-bEZtPVSybj-NOt2RVaiKZA",
        caption: "Laughter in the little things",
        date: "Our favorite coffee dates"
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBOZaFp3pAbi7lhHJiTZDL8bKgyIpirD46_77-0BONpvV6ZQpwMvkMWA2WKMhu_Zve5rKUy2vPUo3jFJDKgvpyhmbS-SyeQXQsPJE9fbW7GvHT3eG4sHncObYKdSAPVqM6hGpSE2yGeLQ-jXPYNC6BCKzZcoPZhPjE2kaBzQ9OsWsrAVOeG_LnPp1HG2bMwIa6RL8k1UXXL6oFezFROCxR55q7Hm99dh9ImVnPG-A",
        caption: "Under the endless night sky",
        date: "Countless talks under starlight"
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-ZVvdUyfa9V2tB6WluSqakGQcgs4MNJHNanCS8wzcTca1EcVGF8NU_ztIGC-z269iiyd7VoYe349pgcExWbwcloEtEvzqJH3P4zwFrqvEMpIfES1xJODrlZApNNG-9kLd2OP0aYOcsWuJ4KLiT6answxc2G3RN2bT92kjCNXg8r_IJLmhPdI0bI4AgJgPjjhF8G5klT2az2rkWVfj4eYa-mTTIPsJ4Vy3Zj7ufw",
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

    // --- Page 04: Photo Gallery Logic ---
    function updateGalleryUI() {
      const current = galleryData[currentGalleryIndex];
      const mainImg = document.getElementById('gallery-main-img');
      const caption = document.getElementById('gallery-main-caption');
      const date = document.getElementById('gallery-main-date');

      mainImg.style.opacity = '0.4';
      setTimeout(() => {
        mainImg.src = current.url;
        caption.innerText = current.caption;
        date.innerText = current.date;
        mainImg.style.opacity = '1';
      }, 150);

      const dotsContainer = document.getElementById('gallery-dots');
      const dots = dotsContainer.querySelectorAll('button');
      dots.forEach((dot, idx) => {
        if (idx === currentGalleryIndex) {
          dot.className = "w-4 h-2.5 rounded-full bg-spideyRed transition-all";
        } else {
          dot.className = "w-2.5 h-2.5 rounded-full bg-slate-700 hover:bg-slate-500 transition-all";
        }
      });

      const thumbs = document.querySelectorAll('.photo-thumb');
      thumbs.forEach((th, idx) => {
        if (idx === currentGalleryIndex) {
          th.classList.add('border-spideyRed', 'scale-105');
          th.classList.remove('border-transparent');
        } else {
          th.classList.remove('border-spideyRed', 'scale-105');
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
    // SOUNDTRACK & WEB AUDIO SYNTHESIZER ENGINE
    // ==============================================================
    let isMusicPlaying = false;
    let currentTrackType = 'preset';
    let currentPresetKey = 'piano';
    let customAudioSourceUrl = '';
    let currentVolume = 0.75;
    let isMuted = false;
    let webAudioCtx = null;
    let synthIntervalId = null;
    let synthStep = 0;
    let synthGainNode = null;

    const romanticPresets = {
      piano: {
        title: "Romantic Spidey Melody",
        subtitle: "Acoustic Spider-Theme Piano",
        notes: [261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 329.63, 349.23, 440.00, 523.25, 392.00, 329.63],
        speed: 380,
        waveType: 'triangle'
      },
      ballad: {
        title: "Multiverse Love Ballad",
        subtitle: "Warm Melodic Synth Chords",
        notes: [220.00, 277.18, 329.63, 440.00, 246.94, 311.13, 369.99, 493.88, 196.00, 246.94, 293.66, 392.00],
        speed: 460,
        waveType: 'sine'
      },
      sunset: {
        title: "Sunset Across the Web",
        subtitle: "Dreamy Ethereal Harmonies",
        notes: [349.23, 440.00, 523.25, 659.25, 329.63, 392.00, 493.88, 587.33, 261.63, 329.63, 392.00, 523.25],
        speed: 520,
        waveType: 'sine'
      },
      lofi: {
        title: "Spider-Man Chill Lofi",
        subtitle: "Relaxed Romantic Heartbeats",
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

    function playAudio() {
      initWebAudio();
      const audioElement = document.getElementById('romantic-audio');

      if (currentTrackType === 'custom' && customAudioSourceUrl) {
        stopSynthMelody();
        audioElement.src = customAudioSourceUrl;
        audioElement.volume = isMuted ? 0 : currentVolume;
        audioElement.play().catch(e => {
          console.warn("Audio element error, falling back to synth", e);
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

      updatePresetGridSelection();

      const track = romanticPresets[key];
      document.getElementById('player-track-name').innerText = track.title;
      document.getElementById('player-track-sub').innerText = track.subtitle;
      document.getElementById('audio-type-badge').innerText = "Synthesized Melodic Chords";

      if (isMusicPlaying) {
        playAudio();
      }
    }

    function updatePresetGridSelection() {
      const cards = document.querySelectorAll('.preset-card');
      const keys = ['piano', 'ballad', 'sunset', 'lofi'];
      cards.forEach((card, i) => {
        if (keys[i] === currentPresetKey && currentTrackType === 'preset') {
          card.className = "preset-card text-left p-2.5 rounded-xl border-2 border-red-500 bg-slate-900/90 shadow-md flex items-center gap-2.5 transition-all group";
        } else {
          card.className = "preset-card text-left p-2.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-900 flex items-center gap-2.5 transition-all group";
        }
      });
    }

    function applyCustomAudioUrl() {
      const urlInput = document.getElementById('custom-audio-url');
      const val = urlInput.value.trim();
      if (!val) return;

      customAudioSourceUrl = val;
      currentTrackType = 'custom';

      document.getElementById('player-track-name').innerText = "Our Chosen Track ♡";
      document.getElementById('player-track-sub').innerText = "Custom MP3 Stream";
      document.getElementById('audio-type-badge').innerText = "Custom Stream";

      const cards = document.querySelectorAll('.preset-card');
      cards.forEach(c => c.className = "preset-card text-left p-2.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-900 flex items-center gap-2.5 transition-all group");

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
        cards.forEach(c => c.className = "preset-card text-left p-2.5 rounded-xl border border-slate-700 bg-slate-900/60 hover:bg-slate-900 flex items-center gap-2.5 transition-all group");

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
        hint.innerText = "Saved as Thirishan's official Spidey melody! ♡";
        hint.classList.add('text-cyan-400', 'font-semibold');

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
        statusText.innerText = "Spidey Beat ♫";
        discIcon.classList.add('animate-spin');
        navEq.classList.remove('hidden');
        navEq.classList.add('flex');
        
        modalVinyl.classList.add('animate-spin');
        modalPlayIcon.setAttribute('data-lucide', 'pause');
        modalPlayBtnText.innerText = "Pause";
        modalEqWave.classList.remove('opacity-40');
      } else {
        statusText.innerText = "Spidey Soundtrack ♫";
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

    function openMusicModal() {
      const modal = document.getElementById('music-modal');
      modal.classList.remove('opacity-0', 'pointer-events-none');
      const card = modal.querySelector('.comic-glass');
      card.classList.remove('scale-95');
      card.classList.add('scale-100');
    }

    function closeMusicModal() {
      const modal = document.getElementById('music-modal');
      modal.classList.add('opacity-0', 'pointer-events-none');
      const card = modal.querySelector('.comic-glass');
      card.classList.add('scale-95');
      card.classList.remove('scale-100');
    }

    document.getElementById('music-modal').addEventListener('click', (e) => {
      if (e.target.id === 'music-modal') {
        closeMusicModal();
      }
    });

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
  
