(() => {
  const $ = (s) => document.querySelector(s);
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          reveal.unobserve(e.target);
        }
      }),
    { threshold: 0.13 },
  );
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
  const music = $("#backgroundMusic"),
    toggle = $("#soundToggle"),
    label = $("#soundLabel");
  let on = false;
  let videoPhaseActive = false;
  let fireworksPhaseActive = false;
  document.addEventListener("background-music-started", () => {
    if (videoPhaseActive || fireworksPhaseActive) {
      music.pause();
      return;
    }
    on = true;
    toggle.setAttribute("aria-pressed", "true");
    label.textContent = "Sound on";
  });
  document.addEventListener("video-phase-started", () => {
    music.pause();
    on = false;
    videoPhaseActive = true;
    toggle.disabled = true;
    toggle.setAttribute("aria-pressed", "false");
    label.textContent = "Sound off";
  });
  document.addEventListener("fireworks-phase-started", () => {
    music.pause();
    on = false;
    fireworksPhaseActive = true;
    toggle.disabled = true;
    toggle.setAttribute("aria-pressed", "false");
    label.textContent = "Sound off";
  });
  document.addEventListener("video-phase-ended", () => {
    videoPhaseActive = false;
    toggle.disabled = false;
    on = false;
    toggle.setAttribute("aria-pressed", "false");
    label.textContent = "Sound off";
  });
  toggle.addEventListener("click", async () => {
    if (videoPhaseActive || fireworksPhaseActive) return;
    try {
      if (!on) {
        await music.play();
        if (videoPhaseActive || fireworksPhaseActive) {
          music.pause();
          return;
        }
        on = true;
        toggle.setAttribute("aria-pressed", "true");
        label.textContent = "Sound on";
      } else {
        music.pause();
        on = false;
        toggle.setAttribute("aria-pressed", "false");
        label.textContent = "Sound off";
      }
    } catch (e) {
      label.textContent = "Add music file";
    }
  });
  const letter = $("#letterContent"),
    letterBtn = $("#openLetter");
  letterBtn.addEventListener("click", () => {
    const open = letter.classList.toggle("open");
    letterBtn.textContent = open ? "CLOSE YOUR LETTER ×" : "OPEN YOUR LETTER ♡";
  });
  const modal = $("#videoModal"),
    video = $("#birthdayVideo"),
    progress = $("#videoProgress"),
    status = $("#videoStatus"),
    closing = $("#videoClosing"),
    back = $("#closeVideo"),
    playButton = $("#playVideo");
  const videos = [
    new URL("../assets/videos/1 heart throw.mp4", import.meta.url).href,
    new URL("../assets/videos/2 desion never regert.mp4", import.meta.url).href,
    new URL("../assets/videos/3 unna vida pala neram.mp4", import.meta.url).href,
    new URL("../assets/videos/4 ethana thanima.mp4", import.meta.url).href,
    new URL("../assets/videos/5 velli kolusu.mp4", import.meta.url).href,
    new URL("../assets/videos/6 annana thalatum.mp4", import.meta.url).href,
  ];
  let currentVideo = 0;
  let sequenceActive = false;
  let sequenceCompleted = false;
  let failedVideo = -1;
  let errorTimer;
  let previousScrollY = 0;
  let previousBodyOverflow = "";

  function finishSequence() {
    sequenceActive = false;
    sequenceCompleted = true;
    video.pause();
    video.removeAttribute("src");
    video.load();
    status.textContent = "";
    closing.hidden = false;
    back.hidden = false;
    back.focus();
  }

  function playVideo(index) {
    if (!sequenceActive) return;
    if (index >= videos.length) {
      finishSequence();
      return;
    }

    window.clearTimeout(errorTimer);
    currentVideo = index;
    video.pause();
    video.muted = false;
    video.volume = index >= 3 ? 0.75 : 1;
    video.src = videos[index];
    video.load();
    progress.textContent = `Video ${index + 1} of ${videos.length}`;
    status.textContent = "";
    closing.hidden = true;
    back.hidden = true;

    video.play().catch(() => {
      if (sequenceActive && currentVideo === index && !video.error) {
        status.textContent = `Video ${index + 1} of ${videos.length} is ready. Use the play control to start it.`;
      }
    });
  }

  video.addEventListener("ended", () => {
    if (sequenceActive) playVideo(currentVideo + 1);
  });
  video.addEventListener("error", () => {
    if (!sequenceActive || failedVideo === currentVideo) return;
    failedVideo = currentVideo;
    status.textContent = `Video ${currentVideo + 1} of ${videos.length} could not be loaded. Moving to the next video...`;
    errorTimer = window.setTimeout(() => playVideo(currentVideo + 1), 1200);
  });

  playButton.addEventListener("click", () => {
    if (sequenceCompleted) {
      document.dispatchEvent(new Event("fireworks-experience-requested"));
      return;
    }

    previousScrollY = window.scrollY;
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    video.pause();
    document.dispatchEvent(new Event("video-phase-started"));
    sequenceActive = true;
    currentVideo = 0;
    failedVideo = -1;
    progress.textContent = `Video 1 of ${videos.length}`;
    closing.hidden = true;
    back.hidden = true;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    playVideo(0);
  });

  back.addEventListener("click", () => {
    if (!back.hidden) {
      sequenceActive = false;
      window.clearTimeout(errorTimer);
      video.pause();
      video.removeAttribute("src");
      video.load();
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      if (sequenceCompleted) playButton.textContent = "Tap Here";
      document.body.style.overflow = previousBodyOverflow;
      window.scrollTo(0, previousScrollY);
      document.dispatchEvent(new Event("video-phase-ended"));
      playButton.focus({ preventScroll: true });
    }
  });
})();
