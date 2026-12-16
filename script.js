(() => {
  "use strict";

  const PASSCODE = "2407";
  const STORAGE_KEY = "puchu_unlocked_session";

  // All 13 Polaroids tailored to Puchu & Mogu's photos
  const PHOTOS = [
    {
      src: "images/photo-01.jpg",
      caption: "My favorite view — you & me 💕",
      category: "us",
      tag: "Us 🎀",
      tilt: "-2.2deg"
    },
    {
      src: "images/photo-02.jpg",
      caption: "Golden hour never looked this pretty ✨",
      category: "puchu",
      tag: "Cutie",
      tilt: "2deg"
    },
    {
      src: "images/photo-03.jpg",
      caption: "Looking like an absolute dream 🎀",
      category: "puchu",
      tag: "Dreamy",
      tilt: "-1.5deg"
    },
    {
      src: "images/photo-04.jpg",
      caption: "The cutest pose in the whole world 🥺",
      category: "puchu",
      tag: "Angel",
      tilt: "2.4deg"
    },
    {
      src: "images/photo-05.jpg",
      caption: "Every tiny detail of you steals my heart 💍",
      category: "puchu",
      tag: "Pretty",
      tilt: "-2.5deg"
    },
    {
      src: "images/photo-06.jpg",
      caption: "Those eyes & that sunlight… my Kohinoor 💎",
      category: "puchu",
      tag: "Kohinoor",
      tilt: "1.8deg"
    },
    {
      src: "images/photo-07.jpg",
      caption: "Pink roses for my prettiest rose 🌹",
      category: "us",
      tag: "Sweet",
      tilt: "-1.8deg"
    },
    {
      src: "images/photo-08.jpg",
      caption: "Mehendi, pink, & my favorite smile 🌸",
      category: "us",
      tag: "Us 💕",
      tilt: "2.2deg"
    },
    {
      src: "images/photo-09.jpg",
      caption: "The cutest cheeks I always want to squish 💗",
      category: "puchu",
      tag: "Laaduuuu",
      tilt: "-2deg"
    },
    {
      src: "images/photo-10.jpg",
      caption: "One song, two earphones, forever vibes 🎧",
      category: "us",
      tag: "Iris 🎵",
      tilt: "1.6deg"
    },
    {
      src: "images/photo-11.jpg",
      caption: "Chasing sunsets with my whole world 🌅",
      category: "puchu",
      tag: "Golden",
      tilt: "-2.3deg"
    },
    {
      src: "images/photo-12.jpg",
      caption: "Wrapped in my favorite comfort 🤍",
      category: "us",
      tag: "Cozy",
      tilt: "2.5deg"
    },
    {
      src: "images/photo-13.jpg",
      caption: "Simply the most cutest girl alive 🦋",
      category: "puchu",
      tag: "Puchu ♡",
      tilt: "-1.4deg"
    }
  ];

  // "Open When..." Envelopes
  const ENVELOPES = [
    {
      title: "Open when you miss me",
      icon: "💌",
      body: "Close your eyes for five seconds, play 'Iris', and remember that right now Mogu is thinking about his Puchu too. No matter how busy the day gets, my heart is always right beside yours."
    },
    {
      title: "Open when you feel sad or tired",
      icon: "🌧️",
      body: "Hey my Laaduuuu, take a soft breath for me. You don't have to carry anything alone. Lean on me whenever you're tired—I'm so proud of you and I'll always be your safest place."
    },
    {
      title: "Open when you doubt how pretty you are",
      icon: "💎",
      body: "Excuse me, ma'am?! Scroll right back up to our Polaroid wall. You are literally the prettiest, most radiant, cutest girl in the entire universe—my Kohinoor. Never, ever forget it!"
    },
    {
      title: "Open when you can't sleep",
      icon: "🌙",
      body: "Imagine me tucking your hair behind your ear, kissing your forehead, and whispering all the silly little reasons I adore you until your eyes get sleepy. Sweet dreams, cutie."
    },
    {
      title: "Open when you need an instant smile",
      icon: "😊",
      body: "Friendly reminder: you are Mogu's favorite notification, favorite person to tease, and the cutest human being alive. Now smile—I know you just did! 💕"
    },
    {
      title: "Open when you think of 24/07",
      icon: "🎀",
      body: "One online confession, and suddenly my whole heart found its home. Best day, best feeling, bestest girl—thank you for choosing me and making my life so magical, Puchu."
    }
  ];

  const COMPLIMENTS = [
    "You are Mogu's Kohinoor forever 💎",
    "Official title: Most Cutest Girl in the Universe 🎀",
    "More love than every lyric in 'Iris' ✨",
    "Warning: Your smile causes instant heart-melting 🥺",
    "Infinite forehead kisses unlocked for Laaduuuu 😘",
    "All I want in this life is you, my Puchu 💕"
  ];

  // ================= DOM REFERENCES =================
  const lockScreen = document.getElementById("lock-screen");
  const lockCard = lockScreen.querySelector(".lock-card");
  const mainSite = document.getElementById("main-site");
  const pinDots = Array.from(document.querySelectorAll("#pin-display .pin-dot"));
  const lockError = document.getElementById("lock-error");
  const confettiLayer = document.getElementById("confetti-layer");

  const musicDrawer = document.getElementById("music-drawer");
  const openMusicBtn = document.getElementById("open-music-drawer");
  const closeMusicBtn = document.getElementById("close-music-drawer");
  const heroPlayIrisBtn = document.getElementById("hero-play-iris");

  const polaroidGrid = document.getElementById("polaroid-grid");
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");

  const envelopeModal = document.getElementById("envelope-modal");
  const envModalTitle = document.getElementById("env-modal-title");
  const envModalBody = document.getElementById("env-modal-body");

  let enteredPin = "";
  let currentFilter = "all";
  let visiblePhotoIndices = PHOTOS.map((_, idx) => idx);
  let activeLightboxPos = 0;

  // ================= GENTLE SOUND CHIME =================
  function playSoftChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.08;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.07, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.48);
      });
    } catch {
      // Ignore audio restrictions silently
    }
  }

  // ================= CONFETTI BURST =================
  function launchConfetti(count = 28) {
    const symbols = ["💖", "🎀", "✨", "🌸", "💕", "💗"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.setProperty("--fall-dur", `${2.1 + Math.random() * 1.6}s`);
      piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 140}px`);
      piece.style.animationDelay = `${Math.random() * 0.35}s`;
      confettiLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }
  }

  // ================= PASSCODE LOCK LOGIC =================
  function updatePinUI() {
    pinDots.forEach((dot, idx) => {
      dot.classList.toggle("filled", idx < enteredPin.length);
    });
  }

  function unlockSite(skipAnimation = false) {
    sessionStorage.setItem(STORAGE_KEY, "1");
    document.body.classList.remove("locked");
    mainSite.classList.remove("hidden");

    if (skipAnimation) {
      lockScreen.classList.add("hidden");
      return;
    }

    playSoftChime();
    launchConfetti(36);
    lockScreen.classList.add("unlocking");
    setTimeout(() => {
      lockScreen.classList.add("hidden");
      lockScreen.classList.remove("unlocking");
    }, 520);
  }

  function lockSiteAgain() {
    sessionStorage.removeItem(STORAGE_KEY);
    enteredPin = "";
    updatePinUI();
    lockError.textContent = "";
    lockScreen.classList.remove("hidden", "unlocking");
    mainSite.classList.add("hidden");
    document.body.classList.add("locked");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function handlePinDigit(digit) {
    if (enteredPin.length >= 4) return;
    enteredPin += digit;
    lockError.textContent = "";
    updatePinUI();

    if (enteredPin.length === 4) {
      if (enteredPin === PASSCODE) {
        unlockSite(false);
      } else {
        lockCard.classList.remove("shake");
        void lockCard.offsetWidth;
        lockCard.classList.add("shake");
        lockError.textContent = "Oops, not quite cutie! Think of our confession day 💕";
        setTimeout(() => {
          enteredPin = "";
          updatePinUI();
        }, 420);
      }
    }
  }

  document.querySelectorAll(".key-btn[data-key]").forEach((btn) => {
    btn.addEventListener("click", () => handlePinDigit(btn.dataset.key));
  });

  document.getElementById("pin-clear").addEventListener("click", () => {
    enteredPin = "";
    lockError.textContent = "";
    updatePinUI();
  });

  document.getElementById("pin-back").addEventListener("click", () => {
    enteredPin = enteredPin.slice(0, -1);
    lockError.textContent = "";
    updatePinUI();
  });

  document.getElementById("lock-again-btn").addEventListener("click", lockSiteAgain);

  if (sessionStorage.getItem(STORAGE_KEY) === "1") {
    unlockSite(true);
  }

  // ================= FLOATING BACKGROUND PARTICLES =================
  function initBackgroundParticles() {
    const canvas = document.getElementById("bg-particles");
    const ctx = canvas.getContext("2d");
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!ctx || prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const items = Array.from({ length: 26 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 7 + Math.random() * 9,
      speedY: 0.35 + Math.random() * 0.55,
      speedX: (Math.random() - 0.5) * 0.4,
      alpha: 0.25 + Math.random() * 0.4,
      type: Math.random() > 0.42 ? "heart" : "sparkle",
      phase: Math.random() * Math.PI * 2
    }));

    function drawHeart(x, y, s, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#f48fb1";
      ctx.beginPath();
      const topCurveHeight = s * 0.3;
      ctx.moveTo(0, topCurveHeight);
      ctx.bezierCurveTo(0, 0, -s / 2, 0, -s / 2, topCurveHeight);
      ctx.bezierCurveTo(-s / 2, (s + topCurveHeight) / 2, 0, (s + topCurveHeight) / 1.15, 0, s);
      ctx.bezierCurveTo(0, (s + topCurveHeight) / 1.15, s / 2, (s + topCurveHeight) / 2, s / 2, topCurveHeight);
      ctx.bezierCurveTo(s / 2, 0, 0, 0, 0, topCurveHeight);
      ctx.fill();
      ctx.restore();
    }

    function drawSparkle(x, y, s, alpha) {
      ctx.save();
      ctx.translate(x, y);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = "#e7b183";
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(s * 0.16, s * 0.16, 0, s * 0.65);
        ctx.quadraticCurveTo(-s * 0.16, s * 0.16, 0, 0);
      }
      ctx.fill();
      ctx.restore();
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      for (const p of items) {
        p.phase += 0.02;
        p.y -= p.speedY;
        p.x += p.speedX + Math.sin(p.phase) * 0.25;

        if (p.y < -24) {
          p.y = height + 24;
          p.x = Math.random() * width;
        }
        if (p.x < -24) p.x = width + 24;
        if (p.x > width + 24) p.x = -24;

        if (p.type === "heart") {
          drawHeart(p.x, p.y, p.size, p.alpha);
        } else {
          drawSparkle(p.x, p.y, p.size, p.alpha);
        }
      }
      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }
  initBackgroundParticles();

  // ================= MUSIC DRAWER =================
  function toggleMusicDrawer(forceOpen) {
    const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : musicDrawer.classList.contains("hidden");
    musicDrawer.classList.toggle("hidden", !shouldOpen);
    openMusicBtn.setAttribute("aria-expanded", String(shouldOpen));
  }

  openMusicBtn.addEventListener("click", () => toggleMusicDrawer());
  closeMusicBtn.addEventListener("click", () => toggleMusicDrawer(false));
  heroPlayIrisBtn.addEventListener("click", () => toggleMusicDrawer(true));

  document.querySelectorAll(".player-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".player-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const source = tab.dataset.source;
      document.getElementById("player-youtube").classList.toggle("hidden", source !== "youtube");
      document.getElementById("player-spotify").classList.toggle("hidden", source !== "spotify");
    });
  });

  // ================= POLAROID GALLERY & LIGHTBOX =================
  function renderPolaroids() {
    visiblePhotoIndices = [];
    polaroidGrid.innerHTML = "";

    PHOTOS.forEach((photo, idx) => {
      if (currentFilter !== "all" && photo.category !== currentFilter) return;
      const posInVisible = visiblePhotoIndices.length;
      visiblePhotoIndices.push(idx);

      const figure = document.createElement("figure");
      figure.className = "polaroid polaroid-card";
      figure.style.setProperty("--tilt", photo.tilt);
      figure.style.setProperty("--tape-rot", `${idx % 2 === 0 ? -3 : 3}deg`);
      figure.tabIndex = 0;
      figure.setAttribute("role", "button");
      figure.setAttribute("aria-label", `View photo: ${photo.caption}`);

      figure.innerHTML = `
        <div class="polaroid-tape" aria-hidden="true"></div>
        <span class="polaroid-badge">${photo.tag}</span>
        <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
        <figcaption>${photo.caption}</figcaption>
      `;

      const openPhoto = () => openLightbox(posInVisible);
      figure.addEventListener("click", openPhoto);
      figure.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPhoto();
        }
      });

      polaroidGrid.appendChild(figure);
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderPolaroids();
    });
  });

  function showLightboxAt(pos) {
    activeLightboxPos = (pos + visiblePhotoIndices.length) % visiblePhotoIndices.length;
    const photo = PHOTOS[visiblePhotoIndices[activeLightboxPos]];
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxCaption.textContent = photo.caption;
    lightboxCounter.textContent = `${activeLightboxPos + 1} of ${visiblePhotoIndices.length}`;
  }

  function openLightbox(pos) {
    showLightboxAt(pos);
    lightbox.classList.remove("hidden");
  }

  function closeModal(modalEl) {
    modalEl.classList.add("hidden");
  }

  document.getElementById("lightbox-prev").addEventListener("click", () => showLightboxAt(activeLightboxPos - 1));
  document.getElementById("lightbox-next").addEventListener("click", () => showLightboxAt(activeLightboxPos + 1));

  document.querySelectorAll('[data-close="lightbox"]').forEach((el) => {
    el.addEventListener("click", () => closeModal(lightbox));
  });

  renderPolaroids();

  // ================= OPEN WHEN ENVELOPES =================
  const envelopesGrid = document.getElementById("envelopes-grid");
  ENVELOPES.forEach((env) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "envelope-card";
    card.innerHTML = `
      <div class="envelope-flap" aria-hidden="true"></div>
      <div class="envelope-seal" aria-hidden="true">${env.icon}</div>
      <h3 class="envelope-title">${env.title}</h3>
      <p class="envelope-cta">Tap to open 🎀</p>
    `;

    card.addEventListener("click", () => {
      card.classList.add("opened");
      envModalTitle.textContent = env.title;
      envModalBody.textContent = env.body;
      envelopeModal.classList.remove("hidden");
      launchConfetti(14);
    });

    envelopesGrid.appendChild(card);
  });

  document.querySelectorAll('[data-close="envelope"]').forEach((el) => {
    el.addEventListener("click", () => closeModal(envelopeModal));
  });

  // ================= KEYBOARD SUPPORT =================
  document.addEventListener("keydown", (e) => {
    if (!lockScreen.classList.contains("hidden")) {
      if (/^[0-9]$/.test(e.key)) handlePinDigit(e.key);
      else if (e.key === "Backspace") {
        enteredPin = enteredPin.slice(0, -1);
        updatePinUI();
      }
      return;
    }

    if (!lightbox.classList.contains("hidden")) {
      if (e.key === "Escape") closeModal(lightbox);
      else if (e.key === "ArrowLeft") showLightboxAt(activeLightboxPos - 1);
      else if (e.key === "ArrowRight") showLightboxAt(activeLightboxPos + 1);
    } else if (!envelopeModal.classList.contains("hidden") && e.key === "Escape") {
      closeModal(envelopeModal);
    }
  });

  // ================= SURPRISE 1: LOVE-O-METER =================
  const meterFill = document.getElementById("meter-fill");
  const meterLabel = document.getElementById("meter-label");
  const complimentBox = document.getElementById("compliment-box");
  const measureBtn = document.getElementById("measure-love-btn");

  const meterSteps = [
    { width: "25%", label: "25% — Just warming up… 💗" },
    { width: "60%", label: "60% — Thinking about your smile ✨" },
    { width: "100%", label: "100% — Wait, it's still going?! 🎀" },
    { width: "100%", label: "500% — My Kohinoor effect!! 💎" },
    { width: "100%", label: "∞% — ERROR: Too much love for Puchu to measure! 💖" }
  ];
  let meterStep = 0;

  measureBtn.addEventListener("click", () => {
    const step = meterSteps[meterStep % meterSteps.length];
    meterFill.style.width = step.width;
    meterLabel.textContent = step.label;
    complimentBox.textContent = COMPLIMENTS[meterStep % COMPLIMENTS.length];

    if (meterStep % meterSteps.length === meterSteps.length - 1) {
      launchConfetti(28);
      playSoftChime();
    }
    meterStep++;
  });

  // ================= SURPRISE 2: PLAYFUL NO BUTTON =================
  const arena = document.getElementById("playful-arena");
  const noBtn = document.getElementById("no-dodge-btn");
  const yesBtn = document.getElementById("yes-forever-btn");
  const questionStatus = document.getElementById("question-status");

  const dodgeMessages = [
    "Nice try, Puchu! 😜",
    "Not allowed, cutie! 🎀",
    "That button is shy, press Yes! 💕",
    "Haha missed me, Laaduuuu! ✨"
  ];
  let dodgeCount = 0;

  function moveNoButton() {
    const arenaRect = arena.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();
    const maxX = Math.max(12, arenaRect.width - btnRect.width - 20);
    const maxY = Math.max(12, arenaRect.height - btnRect.height - 20);
    const randX = Math.floor(Math.random() * maxX);
    const randY = Math.floor(Math.random() * maxY);

    noBtn.style.position = "absolute";
    noBtn.style.left = `${randX}px`;
    noBtn.style.top = `${randY}px`;
    questionStatus.textContent = dodgeMessages[dodgeCount % dodgeMessages.length];
    dodgeCount++;
  }

  noBtn.addEventListener("mouseenter", moveNoButton);
  noBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moveNoButton();
  });

  yesBtn.addEventListener("click", () => {
    questionStatus.textContent = "YAY!! Forever Mogu's Puchu & Laaduuuu! I loveeee youuuu 💖🎀";
    noBtn.classList.add("hidden");
    yesBtn.textContent = "Locked Forever 💕";
    launchConfetti(36);
    playSoftChime();
  });

  // ================= SURPRISE 3: CATCH 10 HEARTS MINI-GAME =================
  const gameBox = document.getElementById("heart-game-box");
  const gameOverlay = document.getElementById("game-overlay");
  const gameMessage = document.getElementById("game-message");
  const startGameBtn = document.getElementById("start-game-btn");
  const gameScoreEl = document.getElementById("game-score");
  const gameTimerEl = document.getElementById("game-timer");

  let gameScore = 0;
  let timeLeft = 15;
  let spawnTimer = null;
  let countdownTimer = null;
  let gameActive = false;

  function stopHeartGame(won) {
    gameActive = false;
    clearInterval(spawnTimer);
    clearInterval(countdownTimer);
    gameBox.querySelectorAll(".catch-heart").forEach((el) => el.remove());

    if (won) {
      gameMessage.innerHTML =
        "🎉 <strong>You did it, Puchu!</strong> Secret Prize Unlocked: <strong>1,000 Forehead Kisses &amp; Warm Hugs from Mogu</strong> (redeemable anytime 💕)";
      launchConfetti(40);
      playSoftChime();
    } else {
      gameMessage.textContent = `You caught ${gameScore} hearts! Almost there, cutie—try once more 🎀`;
    }

    startGameBtn.textContent = "Play Again 💕";
    gameOverlay.classList.remove("hidden");
  }

  function spawnCatchHeart() {
    if (!gameActive) return;
    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "catch-heart";
    const icons = ["💖", "💕", "💗", "🎀"];
    heart.textContent = icons[Math.floor(Math.random() * icons.length)];
    heart.style.left = `${8 + Math.random() * 80}%`;
    heart.style.setProperty("--dur", `${2.2 + Math.random() * 1.1}s`);

    heart.addEventListener("click", () => {
      if (!gameActive) return;
      gameScore++;
      gameScoreEl.textContent = String(gameScore);
      heart.remove();
      if (gameScore >= 10) {
        stopHeartGame(true);
      }
    });

    heart.addEventListener("animationend", () => heart.remove());
    gameBox.appendChild(heart);
  }

  startGameBtn.addEventListener("click", () => {
    gameScore = 0;
    timeLeft = 15;
    gameActive = true;
    gameScoreEl.textContent = "0";
    gameTimerEl.textContent = "15s";
    gameOverlay.classList.add("hidden");

    spawnCatchHeart();
    spawnTimer = setInterval(spawnCatchHeart, 480);
    countdownTimer = setInterval(() => {
      timeLeft--;
      gameTimerEl.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        stopHeartGame(gameScore >= 10);
      }
    }, 1000);
  });
})();
