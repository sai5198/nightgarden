const LUNAR_MONTH = 29.53058867;
const KNOWN_NEW_MOON = 2451550.1;

function moonPhase(date) {
  const julianDay = date.getTime() / 86400000 + 2440587.5;
  const phase = ((julianDay - KNOWN_NEW_MOON) / LUNAR_MONTH) % 1;
  return phase < 0 ? phase + 1 : phase;
}

function moonName(phase) {
  if (phase < 0.035 || phase >= 0.965) return 'New moon';
  if (phase < 0.22) return 'Waxing crescent';
  if (phase < 0.28) return 'First quarter';
  if (phase < 0.47) return 'Waxing gibbous';
  if (phase < 0.53) return 'Full moon';
  if (phase < 0.72) return 'Waning gibbous';
  if (phase < 0.78) return 'Last quarter';
  return 'Waning crescent';
}

export function mountNightSky(canvas, moonLabel, pollenLayer) {
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) throw new Error('Nightgarden requires a 2D canvas context.');

  const root = document.getElementById('night-sky');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const weakDevice =
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4) ||
    Boolean(connection && connection.saveData);

  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let scrollOffset = window.scrollY;
  let pointerX = 0;
  let pointerY = 0;
  let stars = [];
  let mode = 'full';
  let phase = 0;
  let phaseDate = '';
  let frame = null;
  let shootingStar = null;
  let nextShootingStar = 0;

  function makeStars() {
    const count = mode === 'calm' ? (weakDevice ? 18 : 32) : weakDevice ? 48 : 112;
    stars = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.15 + Math.random() * 0.85,
      size: 0.45 + Math.random() * 1.15,
      alpha: 0.22 + Math.random() * 0.55,
      hue: Math.random() < 0.18 ? 48 : Math.random() < 0.5 ? 218 : 258,
    }));
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, weakDevice ? 1 : 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    draw(performance.now());
  }

  function drawMoon() {
    const radius = 22;
    const x = Math.max(radius + 14, width - 58);
    const y = 112;

    context.save();
    context.shadowColor = 'rgba(230, 225, 190, 0.28)';
    context.shadowBlur = 18;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = 'rgba(184, 181, 166, 0.16)';
    context.fill();
    context.shadowBlur = 0;

    context.beginPath();
    if (phase < 0.5) {
      const terminator = radius * Math.cos(phase * Math.PI * 2);
      context.arc(x, y, radius, -Math.PI / 2, Math.PI / 2, false);
      context.ellipse(
        x,
        y,
        Math.abs(terminator),
        radius,
        0,
        Math.PI / 2,
        -Math.PI / 2,
        terminator > 0,
      );
    } else {
      const terminator = radius * Math.cos(phase * Math.PI * 2);
      context.arc(x, y, radius, -Math.PI / 2, Math.PI / 2, true);
      context.ellipse(
        x,
        y,
        Math.abs(terminator),
        radius,
        0,
        Math.PI / 2,
        -Math.PI / 2,
        terminator < 0,
      );
    }
    context.closePath();
    const light = context.createRadialGradient(x - 7, y - 8, 2, x, y, radius * 1.2);
    light.addColorStop(0, '#fff7d9');
    light.addColorStop(0.65, '#d6d1b3');
    light.addColorStop(1, '#a8a796');
    context.fillStyle = light;
    context.fill();
    context.restore();
  }

  function drawShootingStar(now) {
    if (mode !== 'full') return;
    if (!shootingStar && now >= nextShootingStar) {
      shootingStar = {
        start: now,
        x: width * (0.18 + Math.random() * 0.66),
        y: height * (0.08 + Math.random() * 0.3),
      };
      nextShootingStar = now + 60000 + Math.random() * 90000;
    }
    if (!shootingStar) return;

    const elapsed = now - shootingStar.start;
    if (elapsed > 1200) {
      shootingStar = null;
      return;
    }

    const progress = elapsed / 1200;
    const x = shootingStar.x + progress * 170;
    const y = shootingStar.y + progress * 105;
    const tail = context.createLinearGradient(x - 82, y - 50, x, y);
    tail.addColorStop(0, 'rgba(220, 226, 255, 0)');
    tail.addColorStop(0.8, `rgba(220, 226, 255, ${Math.sin(progress * Math.PI) * 0.5})`);
    tail.addColorStop(1, 'rgba(255, 250, 225, 0.8)');
    context.beginPath();
    context.moveTo(x - 82, y - 50);
    context.lineTo(x, y);
    context.strokeStyle = tail;
    context.lineWidth = 1.4;
    context.stroke();
  }

  function draw(now) {
    context.clearRect(0, 0, width, height);
    const pointerShiftX = pointerX * 14;
    const pointerShiftY = pointerY * 10;

    for (const star of stars) {
      const x = ((star.x * width + pointerShiftX * star.depth) % width + width) % width;
      const y = ((star.y * height + scrollOffset * star.depth * 0.08 + pointerShiftY * star.depth) % height + height) % height;
      const gentleDrift = mode === 'full' && !reducedMotion.matches ? Math.sin(now * 0.00018 + star.x * 17) * 0.06 : 0;
      context.fillStyle = `hsla(${star.hue}, 48%, 88%, ${Math.max(0.12, star.alpha + gentleDrift)})`;
      context.fillRect(x, y, star.size, star.size);
    }

    drawMoon();
    drawShootingStar(now);
  }

  function canAnimate() {
    return mode === 'full' && !reducedMotion.matches && !document.hidden;
  }

  function animate() {
    if (!canAnimate() || frame !== null) return;
    const tick = (now) => {
      frame = null;
      if (!canAnimate()) return;
      draw(now);
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
  }

  function stop() {
    if (frame !== null) window.cancelAnimationFrame(frame);
    frame = null;
  }

  function update(date, effects) {
    const nextMode = effects === 'calm' ? 'calm' : 'full';
    const dateKey = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    let needsDraw = false;
    if (nextMode !== mode) {
      mode = nextMode;
      root.classList.toggle('effects-calm', mode === 'calm');
      makeStars();
      needsDraw = true;
    }
    if (dateKey !== phaseDate) {
      phaseDate = dateKey;
      phase = moonPhase(date);
      moonLabel.textContent = `${moonName(phase)} on ${date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.`;
      needsDraw = true;
    }
    if (needsDraw) draw(performance.now());
    if (canAnimate()) animate();
    else stop();
  }

  function emitPollen({ x, y, targetX, targetY }) {
    if (mode !== 'full' || reducedMotion.matches) return;
    const count = weakDevice ? 6 : 10;
    for (let index = 0; index < count; index += 1) {
      const particle = document.createElement('span');
      particle.className = 'pollen-mote';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.setProperty('--pollen-x', `${targetX - x + (Math.random() - 0.5) * 54}px`);
      particle.style.setProperty('--pollen-y', `${targetY - y + (Math.random() - 0.5) * 40}px`);
      particle.style.animationDelay = `${index * 24}ms`;
      particle.addEventListener('animationend', () => particle.remove(), { once: true });
      pollenLayer.appendChild(particle);
    }
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener(
    'scroll',
    () => {
      scrollOffset = window.scrollY;
    },
    { passive: true },
  );
  window.addEventListener(
    'pointermove',
    (event) => {
      pointerX = event.clientX / Math.max(width, 1) - 0.5;
      pointerY = event.clientY / Math.max(height, 1) - 0.5;
    },
    { passive: true },
  );
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else {
      draw(performance.now());
      animate();
    }
  });
  reducedMotion.addEventListener('change', () => {
    draw(performance.now());
    if (canAnimate()) animate();
    else stop();
  });

  makeStars();
  nextShootingStar = performance.now() + 60000 + Math.random() * 90000;
  resize();

  return { update, emitPollen };
}
