import { lightEffects } from './light-effects.js';

const board = document.querySelector('.processor-board');
const canvas = board?.querySelector('.processor-traces');
const context = canvas?.getContext('2d');
const boardContext = board?.querySelector('.processor-wiring')?.getContext('2d');

if (context && boardContext) drawProcessor(board, canvas, context, boardContext);

function drawProcessor(board, canvas, context, boardContext) {
  const scene = canvas.parentElement;
  const chip = scene.querySelector('.processor-chip');
  const control = board.querySelector('.processor-control');
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const width = 480, height = 380;
  const cycle = 4800, speed = .13, transfer = 250, trail = 38;
  const wiring = new Path2D(), terminals = new Path2D();
  const lanes = [
    [0, [[22, 64], [76, 64], [152, 140], [174, 140]], [[306, 140], [330, 140], [407, 63], [458, 63]]],
    [530, [[15, 128], [65, 128], [105, 168], [174, 168]], [[306, 168], [371, 168], [411, 128], [463, 128]]],
    [1050, [[24, 190], [174, 190]], [[306, 190], [454, 190]]],
    [1660, [[15, 252], [63, 252], [102, 213], [174, 213]], [[306, 213], [369, 213], [410, 254], [463, 254]]],
    [2270, [[23, 319], [77, 319], [156, 240], [174, 240]], [[306, 240], [325, 240], [404, 319], [459, 319]]],
    [3000, [[128, 26], [128, 58], [196, 126]], [[196, 254], [196, 270], [130, 336], [130, 356]]],
    [3550, [[240, 20], [240, 126]], [[240, 254], [240, 359]]],
    [4120, [[354, 26], [354, 51], [279, 126]], [[279, 254], [279, 277], [343, 341], [343, 356]]],
  ].map(([delay, input, output]) => {
    for (const [x, y] of [input[0], output.at(-1)]) {
      terminals.moveTo(x + 3.5, y);
      terminals.arc(x, y, 3.5, 0, Math.PI * 2);
    }
    return { delay, input: trace(input), output: trace(output) };
  });

  let visible = false, paused = false, frame = 0, lastDraw = 0, elapsed = 950;
  let dark = root.dataset.theme === 'dark';
  let displayedPower;

  function trace(points) {
    const path = new Path2D();
    path.moveTo(...points[0]);
    const stops = [0];
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i];
      const [previousX, previousY] = points[i - 1];
      path.lineTo(x, y);
      stops.push(stops[i - 1] + Math.hypot(x - previousX, y - previousY));
    }
    wiring.addPath(path);
    const length = stops.at(-1);
    return { path, points, stops, length, dash: [trail, length + trail] };
  }

  function drawPulse(route, distance, color) {
    if (distance < 0 || distance > route.length + trail) return;
    context.strokeStyle = color;
    context.setLineDash(route.dash);
    context.lineDashOffset = trail - distance;
    context.globalAlpha = .23;
    context.lineWidth = 7;
    context.stroke(route.path);
    context.globalAlpha = .95;
    context.lineWidth = 2.3;
    context.stroke(route.path);
    if (distance > route.length) return;
    const end = route.stops.findIndex((stop, index) => index > 0 && stop >= distance);
    const fraction = (distance - route.stops[end - 1]) / (route.stops[end] - route.stops[end - 1]);
    const [x, y] = route.points[end - 1];
    const [nextX, nextY] = route.points[end];
    context.beginPath();
    context.arc(x + (nextX - x) * fraction, y + (nextY - y) * fraction, 2.7, 0, Math.PI * 2);
    context.fillStyle = dark ? '#fff1da' : '#fff9ef';
    context.fill();
  }

  function paintWiring() {
    boardContext.clearRect(0, 0, width, height);
    boardContext.globalAlpha = .65;
    boardContext.lineWidth = 1.3;
    boardContext.strokeStyle = dark ? '#bc8f6a' : '#a6724e';
    boardContext.stroke(wiring);
    boardContext.fillStyle = dark ? '#211d19' : '#eee1d2';
    boardContext.fill(terminals);
    boardContext.stroke(terminals);
  }

  function paint() {
    context.clearRect(0, 0, width, height);
    let power = 0;
    if (!reducedMotion.matches) {
      for (const lane of lanes) {
        const time = (elapsed - lane.delay + cycle) % cycle;
        const arrival = time - lane.input.length / speed;
        power = Math.max(power, 1 - Math.abs(arrival - transfer / 2) / transfer);
        drawPulse(lane.input, time * speed, dark ? '#ffac78' : '#a84b2b');
        drawPulse(lane.output, (arrival - transfer) * speed, dark ? '#8cdbd4' : '#2f7779');
      }
    }
    const nextPower = power.toFixed(2);
    if (nextPower !== displayedPower) {
      chip.style.setProperty('--chip-power', nextPower);
      displayedPower = nextPower;
    }
  }

  function tick(now) {
    const step = now - lastDraw;
    if (step >= (lightEffects ? 60 : 30)) {
      elapsed = (elapsed + step) % cycle;
      lastDraw = now;
      paint();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    control.hidden = reducedMotion.matches;
    if (paused || reducedMotion.matches || !visible || document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else if (!frame) {
      lastDraw = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }

  function refreshSize() {
    const scale = Math.min(devicePixelRatio, lightEffects ? 1 : 2);
    const pixelsWide = Math.round(canvas.clientWidth * scale);
    const pixelsHigh = Math.round(canvas.clientHeight * scale);
    for (const layer of [boardContext, context]) {
      layer.canvas.width = pixelsWide;
      layer.canvas.height = pixelsHigh;
      layer.setTransform(pixelsWide / width, 0, 0, pixelsHigh / height, 0, 0);
      layer.lineCap = 'round';
      layer.lineJoin = 'round';
    }
    paintWiring();
    paint();
  }

  control.addEventListener('click', () => {
    paused = !paused;
    control.textContent = paused ? 'Play animation' : 'Pause animation';
    syncMotion();
  });
  reducedMotion.addEventListener('change', () => { paint(); syncMotion(); });
  document.addEventListener('visibilitychange', syncMotion);
  new ResizeObserver(refreshSize).observe(scene);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncMotion(); }).observe(scene);
  new MutationObserver(() => {
    dark = root.dataset.theme === 'dark';
    paintWiring();
    paint();
  }).observe(root, { attributeFilter: ['data-theme'] });
  scene.dataset.ready = '';
  refreshSize();
  syncMotion();
}
