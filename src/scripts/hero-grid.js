import { lightEffects } from './light-effects.js';

const canvas = document.querySelector('.hero-grid');
if (canvas && !navigator.maxTouchPoints) startGrid(canvas);
function startGrid(canvas) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const hero = canvas.closest('.home-intro');
  const blocked = matchMedia('(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const dots = [], palette = [];
  const spacing = 26, baseRadius = 1.2, reach = 200, haloRadius = 14;
  let base, bounds, width, height, scaleX, scaleY, pointer, dark;
  let frame = 0, lastFrame = 0, lastMove = -Infinity, phase = 0;
  function requestDraw() {
    if (frame || canvas.hidden) return;
    lastFrame = performance.now();
    frame = requestAnimationFrame(draw);
  }

  function rebuild() {
    cancelAnimationFrame(frame);
    frame = 0;
    canvas.hidden = blocked.matches || document.hidden;
    if (canvas.hidden) return;
    dark = root.dataset.theme === 'dark';
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(devicePixelRatio, lightEffects ? 1 : 2);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    scaleX = canvas.width / width;
    scaleY = canvas.height / height;
    bounds = canvas.getBoundingClientRect();
    // Measure text nodes so the empty width of the block-level emphasis stays interactive.
    const textBounds = [], range = document.createRange();
    for (const element of hero.querySelectorAll('h1, p')) {
      const text = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      for (let node = text.nextNode(); node; node = text.nextNode()) {
        if (!node.textContent.trim()) continue;
        range.selectNodeContents(node);
        textBounds.push(...range.getClientRects());
      }
    }
    dots.length = palette.length = 0;
    for (let hue = 0; hue < 360; hue += 6) {
      const tone = `${hue} ${dark ? '68% 68%' : '82% 42%'}`;
      const halo = context.createRadialGradient(0, 0, 0, 0, 0, haloRadius);
      halo.addColorStop(0, `hsl(${tone} / .54)`);
      halo.addColorStop(.42, `hsl(${tone} / .17)`);
      halo.addColorStop(1, `hsl(${tone} / 0)`);
      palette.push({ core: `hsl(${tone})`, halo });
    }
    base = new Path2D();
    for (let y = spacing / 2; y < height; y += spacing) {
      for (let x = spacing / 2; x < width; x += spacing) {
        const underText = textBounds.some((rect) => x + bounds.left + haloRadius >= rect.left &&
          x + bounds.left - haloRadius <= rect.right && y + bounds.top + haloRadius >= rect.top &&
          y + bounds.top - haloRadius <= rect.bottom);
        const hue = Math.floor((x * 1.4 + y * 1.1 + Math.sin(x / 90) * 20) / 6) % palette.length;
        dots.push({ x, y, hue, level: 0, gain: underText ? .17 : 1 });
        base.moveTo(x + baseRadius, y);
        base.arc(x, y, baseRadius, 0, Math.PI * 2);
      }
    }
    lastFrame = performance.now();
    draw(lastFrame);
  }
  function draw(now) {
    const elapsed = Math.max(0, now - lastFrame);
    if (lightEffects && frame && elapsed < 30) {
      frame = requestAnimationFrame(draw);
      return;
    }
    lastFrame = now;
    const active = pointer && now - lastMove < 120;
    const x = active ? pointer.clientX - bounds.left : -1;
    const y = active ? pointer.clientY - bounds.top : -1;
    const inside = x >= 0 && x < width && y >= 0 && y < height;
    const rise = 1 - Math.exp(-elapsed / 36), decay = 1 - Math.exp(-elapsed / 225);
    phase = (phase + elapsed * .014) % 360;
    const shift = Math.floor(phase / 6);
    let glowing = false;
    context.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    context.clearRect(0, 0, width, height);
    context.globalAlpha = dark ? .25 : .28;
    context.fillStyle = dark ? '#b4a08e' : '#313c85';
    context.fill(base);
    context.globalCompositeOperation = dark ? 'lighter' : 'source-over';
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      const distance = inside ? (dot.x - x) ** 2 + (dot.y - y) ** 2 : reach ** 2;
      const target = distance < reach ** 2 ? (1 - Math.sqrt(distance) / reach) ** 2 : 0;
      dot.level += (target - dot.level) * (target > dot.level ? rise : decay);
      if (!target && dot.level < .005) dot.level = 0;
      glowing ||= dot.level > 0;
      if (dot.level <= .05) continue;
      context.setTransform(scaleX, 0, 0, scaleY, dot.x * scaleX, dot.y * scaleY);
      context.globalAlpha = dot.level * dot.gain;
      context.fillStyle = palette[(dot.hue + shift) % palette.length].halo;
      context.fillRect(-haloRadius, -haloRadius, haloRadius * 2, haloRadius * 2);
    }
    context.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    context.globalCompositeOperation = 'source-over';
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      if (!dot.level) continue;
      context.globalAlpha = dot.level * dot.gain;
      context.fillStyle = palette[(dot.hue + shift) % palette.length].core;
      context.beginPath();
      context.arc(dot.x, dot.y, baseRadius + dot.level * 1.8, 0, Math.PI * 2);
      context.fill();
    }
    frame = inside || glowing ? requestAnimationFrame(draw) : 0;
  }
  hero.addEventListener('pointermove', (event) => {
    if (canvas.hidden || event.pointerType !== 'mouse') return;
    if (!frame) bounds = canvas.getBoundingClientRect();
    if (pointer) phase = (phase + Math.hypot(event.clientX - pointer.clientX, event.clientY - pointer.clientY) * .12) % 360;
    pointer = event;
    lastMove = performance.now();
    requestDraw();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { pointer = null; });
  window.addEventListener('scroll', () => { if (frame) bounds = canvas.getBoundingClientRect(); }, { passive: true });
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(rebuild, 150);
  }, { passive: true });
  document.addEventListener('visibilitychange', rebuild);
  blocked.addEventListener('change', rebuild);
  new MutationObserver(rebuild).observe(root, { attributeFilter: ['data-theme'] });
  rebuild();
}
