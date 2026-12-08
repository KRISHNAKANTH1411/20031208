(() => {
  const experience = document.querySelector("#fireworksExperience");
  const canvas = document.querySelector("#fireworksCanvas");
  const context = canvas.getContext("2d");
  const intro = document.querySelector("#fireworksIntro");
  const instruction = document.querySelector("#fireworksInstruction");
  const birthdayContent = document.querySelector("#birthdayContent");
  const music = document.querySelector("#backgroundMusic");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const palette = [
    { css: "#8bdcff", rgb: "139,220,255" },
    { css: "#f4a8d7", rgb: "244,168,215" },
    { css: "#b69aff", rgb: "182,154,255" },
    { css: "#e1caff", rgb: "225,202,255" },
    { css: "#fff8ff", rgb: "255,248,255" },
    { css: "#f8d790", rgb: "248,215,144" },
  ];
  const rockets = [];
  const sparks = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let active = false;
  let ready = false;

  function resizeCanvas() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function burstAt(x, y, color) {
    const count = reducedMotion ? 24 : 54;
    for (let index = 0; index < count; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = randomBetween(1.3, reducedMotion ? 3.2 : 6.2);
      const useAccent = index % 5 === 0;
      const sparkColor = useAccent
        ? palette[Math.floor(Math.random() * palette.length)]
        : color;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: randomBetween(0.025, 0.075),
        drag: randomBetween(0.982, 0.991),
        life: randomBetween(34, reducedMotion ? 50 : 88),
        maxLife: 88,
        radius: randomBetween(1, 2.3),
        color: sparkColor,
        trail: [],
      });
    }
    if (sparks.length > 1800) {
      sparks.splice(0, sparks.length - 1800);
    }
  }

  function launchFirework(targetX, targetY) {
    const color = palette[Math.floor(Math.random() * palette.length)];
    if (reducedMotion) {
      burstAt(targetX, targetY, color);
      return;
    }

    rockets.push({
      x: targetX,
      y: height + 12,
      targetX,
      targetY,
      speed: randomBetween(6, 10),
      color,
      trail: [],
    });
  }

  function drawRocket(rocket) {
    const trail = rocket.trail;
    if (trail.length > 1) {
      context.beginPath();
      context.moveTo(trail[0].x, trail[0].y);
      for (let index = 1; index < trail.length; index += 1) {
        context.lineTo(trail[index].x, trail[index].y);
      }
      context.strokeStyle = `rgba(${rocket.color.rgb},0.55)`;
      context.lineWidth = 2;
      context.shadowBlur = 12;
      context.shadowColor = rocket.color.css;
      context.stroke();
    }
    context.beginPath();
    context.arc(rocket.x, rocket.y, 2.4, 0, Math.PI * 2);
    context.fillStyle = "#fff8ff";
    context.shadowBlur = 16;
    context.shadowColor = rocket.color.css;
    context.fill();
    context.shadowBlur = 0;
  }

  function updateRockets() {
    for (let index = rockets.length - 1; index >= 0; index -= 1) {
      const rocket = rockets[index];
      rocket.trail.push({ x: rocket.x, y: rocket.y });
      if (rocket.trail.length > 8) rocket.trail.shift();
      rocket.y -= Math.min(rocket.speed, rocket.y - rocket.targetY);
      drawRocket(rocket);
      if (rocket.y <= rocket.targetY) {
        burstAt(rocket.targetX, rocket.targetY, rocket.color);
        rockets.splice(index, 1);
      }
    }
  }

  function updateSparks() {
    context.globalCompositeOperation = "lighter";
    for (let index = sparks.length - 1; index >= 0; index -= 1) {
      const spark = sparks[index];
      spark.trail.push({ x: spark.x, y: spark.y });
      if (spark.trail.length > 5) spark.trail.shift();
      spark.x += spark.vx;
      spark.y += spark.vy;
      spark.vx *= spark.drag;
      spark.vy = spark.vy * spark.drag + spark.gravity;
      spark.life -= 1;
      const alpha = Math.max(0, spark.life / spark.maxLife);

      if (spark.trail.length > 1) {
        context.beginPath();
        context.moveTo(spark.trail[0].x, spark.trail[0].y);
        for (let point = 1; point < spark.trail.length; point += 1) {
          context.lineTo(spark.trail[point].x, spark.trail[point].y);
        }
        context.strokeStyle = `rgba(${spark.color.rgb},${alpha * 0.6})`;
        context.lineWidth = spark.radius;
        context.shadowBlur = 9;
        context.shadowColor = spark.color.css;
        context.stroke();
      }

      context.beginPath();
      context.arc(spark.x, spark.y, spark.radius * alpha, 0, Math.PI * 2);
      context.fillStyle = `rgba(${spark.color.rgb},${alpha})`;
      context.shadowBlur = 12;
      context.shadowColor = spark.color.css;
      context.fill();

      if (spark.life <= 0) sparks.splice(index, 1);
    }
    context.globalCompositeOperation = "source-over";
    context.shadowBlur = 0;
  }

  function renderFrame() {
    if (!active) return;
    context.fillStyle = "rgba(3,4,11,0.22)";
    context.fillRect(0, 0, width, height);
    updateRockets();
    updateSparks();
    requestAnimationFrame(renderFrame);
  }

  function onPointerDown(event) {
    if (!active || !ready || !event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    launchFirework(event.clientX, event.clientY);
  }

  function openExperience() {
    if (active) return;
    active = true;
    ready = false;
    birthdayContent.hidden = true;
    document.body.style.overflow = "hidden";
    experience.hidden = false;
    intro.hidden = false;
    intro.classList.remove("is-fading");
    instruction.hidden = true;
    instruction.classList.remove("is-visible");
    rockets.length = 0;
    sparks.length = 0;
    music.pause();
    document.dispatchEvent(new Event("fireworks-phase-started"));
    resizeCanvas();
    context.clearRect(0, 0, width, height);
    requestAnimationFrame(renderFrame);

    window.setTimeout(() => {
      intro.classList.add("is-fading");
      window.setTimeout(() => {
        intro.hidden = true;
        instruction.hidden = false;
        requestAnimationFrame(() => {
          instruction.classList.add("is-visible");
          ready = true;
        });
      }, reducedMotion ? 1 : 800);
    }, 5000);
  }

  document.addEventListener("fireworks-experience-requested", openExperience);
  experience.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("resize", () => {
    if (active) resizeCanvas();
  });
})();
