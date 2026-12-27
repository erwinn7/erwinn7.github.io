import { useEffect, useRef } from 'react';
import { useAnimationEngine } from './AnimationContext';

const CURSOR_PALETTE = [
  '#38BDF8', // sky
  '#A78BFA', // violet
  '#34D399', // emerald
  '#FBBF24', // amber
  '#F472B6', // pink
  '#60A5FA', // blue
  '#FB7185', // rose
  '#2DD4BF', // teal
  '#C084FC', // purple
  '#FACC15', // yellow
  '#4ADE80', // green
  '#818CF8', // indigo
  '#FB923C', // orange
  '#22D3EE', // cyan
  '#E879F9', // fuchsia
  '#A3E635', // lime
];

interface CursorParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  angle: number;
  color: string;
  orbitAngle: number;
  orbitRadius: number;
  orbitSpeed: number;
  driftPhase: number;
  driftSpeed: number;
}

function getTargetCursorCount(width: number): number {
  if (width <= 640) return 6; // Strictly <= 6 cursors on mobile (375px constraint)
  if (width <= 1024) return 10;
  return 16;
}

function createCursors(count: number, w: number, h: number): CursorParticle[] {
  const cx = w / 2;
  const cy = h / 2;
  const list: CursorParticle[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    list.push({
      x: cx + Math.cos(angle) * 14,
      y: cy + Math.sin(angle) * 14,
      vx: Math.cos(angle) * (180 + (i % 4) * 55),
      vy: Math.sin(angle) * (180 + (i % 4) * 55),
      tx: cx + Math.cos(angle) * (Math.min(w, h) * 0.24),
      ty: cy + Math.sin(angle) * (Math.min(w, h) * 0.24),
      angle,
      color: CURSOR_PALETTE[i % CURSOR_PALETTE.length],
      orbitAngle: angle,
      orbitRadius: 72 + (i % 3) * 34,
      orbitSpeed: (i % 2 === 0 ? 1 : -1) * (1.2 + (i % 4) * 0.25),
      driftPhase: i * 1.37,
      driftSpeed: 0.45 + (i % 5) * 0.12,
    });
  }
  return list;
}

function drawCursorArrow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  color: string,
  scale = 1,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(scale, scale);

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(13, 5.5);
  ctx.lineTo(7.2, 7.6);
  ctx.lineTo(5.2, 13.5);
  ctx.closePath();

  ctx.fillStyle = color;
  ctx.fill();
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = 'rgba(7, 7, 11, 0.85)';
  ctx.stroke();
  ctx.restore();
}

function drawCrosshair(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, alpha: number) {
  ctx.save();
  ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(x - size, y);
  ctx.lineTo(x + size, y);
  ctx.moveTo(x, y - size);
  ctx.lineTo(x, y + size);
  ctx.stroke();
  ctx.restore();
}

function drawSelectionBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  progress: number,
) {
  const blue = '#0D99FF';
  const fadeOut = progress > 0.82 ? Math.max(0, (1 - progress) / 0.18) : 1;
  const drawIn = Math.min(1, progress / 0.28);
  const curW = Math.max(6, w * drawIn);
  const curH = Math.max(6, h * drawIn);

  ctx.save();
  ctx.globalAlpha = fadeOut;

  // Subtle selection tint while constructing
  ctx.fillStyle = 'rgba(13, 153, 255, 0.045)';
  ctx.fillRect(x, y, curW, curH);

  // Crisp #0D99FF border
  ctx.strokeStyle = blue;
  ctx.lineWidth = 1.25;
  ctx.strokeRect(x + 0.5, y + 0.5, curW - 1, curH - 1);

  // 4 Figma corner handles (white fill + #0D99FF stroke)
  const hs = 6;
  const corners = [
    [x, y],
    [x + curW, y],
    [x, y + curH],
    [x + curW, y + curH],
  ];
  for (const [cx, cy] of corners) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx - hs / 2, cy - hs / 2, hs, hs);
    ctx.strokeStyle = blue;
    ctx.lineWidth = 1.25;
    ctx.strokeRect(cx - hs / 2, cy - hs / 2, hs, hs);
  }

  // Sweeping vertical typing/reveal caret inside the frame
  if (progress >= 0.2 && progress < 0.88) {
    const caretRatio = (progress - 0.2) / 0.68;
    const caretX = x + Math.min(w - 4, Math.max(6, w * caretRatio));
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(caretX, y + 6);
    ctx.lineTo(caretX, y + Math.min(curH - 6, 30));
    ctx.stroke();
  }

  // Real dimensions pill label (W × H) centered underneath the box
  const label = `${Math.round(w)} × ${Math.round(h)}`;
  ctx.font = '600 10px "JetBrains Mono", ui-monospace, monospace';
  const tw = ctx.measureText(label).width;
  const pw = tw + 10;
  const ph = 16;
  const px = Math.max(6, Math.min(x + curW / 2 - pw / 2, ctx.canvas.clientWidth - pw - 6));
  const py = y + curH + 6 + ph < ctx.canvas.clientHeight ? y + curH + 6 : Math.max(6, y - ph - 6);

  ctx.fillStyle = blue;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 3);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(label, px + pw / 2, py + ph / 2 + 0.5);

  // Subtle white crosshair on active drawing corner
  if (progress < 0.75) {
    drawCrosshair(ctx, x + curW, y + curH, 5, 0.85 * fadeOut);
  }

  ctx.restore();
}

export function CursorCanvas() {
  const { reducedMotion, phase, engineRef } = useAnimationEngine();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion || phase === 'skipped') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let targetCount = getTargetCursorCount(width);
    let cursors = createCursors(targetCount, width, height);
    engineRef.current.cursorCount = targetCount;
    canvas.dataset.cursorCount = String(targetCount);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nextCount = getTargetCursorCount(width);
      if (nextCount !== targetCount) {
        targetCount = nextCount;
        cursors = createCursors(targetCount, width, height);
        engineRef.current.cursorCount = targetCount;
        canvas.dataset.cursorCount = String(targetCount);
      }
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const state = engineRef.current;

      ctx.clearRect(0, 0, width, height);

      const activeBoxes: { x: number; y: number; w: number; h: number; progress: number }[] = [];
      for (const box of state.activeLayers.values()) {
        const rect = box.el.getBoundingClientRect();
        if (rect.width < 4 || rect.height < 4) continue;
        if (rect.bottom < -40 || rect.top > height + 40) continue;
        const progress = Math.min(1, Math.max(0, (now - box.startedAt) / box.durationMs));
        activeBoxes.push({ x: rect.left, y: rect.top, w: rect.width, h: rect.height, progress });
        drawSelectionBox(ctx, rect.left, rect.top, rect.width, rect.height, progress);
      }

      const cx = width / 2;
      const cy = height / 2;
      const isMobile = width <= 640;

      // Intro burst crosses radiating from center during initial 1.25s
      if (state.phase === 'intro-burst') {
        const elapsed = (now - state.introStartedAt) * (state.speed === 2 ? 1.8 : 1);
        const burstRatio = Math.min(1, elapsed / 1200);
        const crossAlpha = elapsed < 1250 ? Math.sin(burstRatio * Math.PI) * 0.78 : 0;
        if (crossAlpha > 0.02) {
          const crossCount = isMobile ? 6 : 12;
          for (let i = 0; i < crossCount; i++) {
            const a = (i / crossCount) * Math.PI * 2 + elapsed * 0.0008;
            const r = 42 + burstRatio * (Math.min(width, height) * 0.32) * (0.65 + (i % 3) * 0.22);
            drawCrosshair(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 5, crossAlpha);
          }
        }
      }

      const t = now * 0.001;
      const smileyActive =
        state.smileyMode && activeBoxes.length === 0 && state.phase !== 'intro-burst';

      for (let i = 0; i < cursors.length; i++) {
        const c = cursors[i];

        if (state.phase === 'intro-burst') {
          const elapsed = (now - state.introStartedAt) * (state.speed === 2 ? 1.8 : 1);
          if (elapsed < 450) {
            // Burst outward from center
            const p = elapsed / 450;
            const dist = (Math.min(width, height) * (isMobile ? 0.34 : 0.28)) * (1 - (1 - p) ** 3);
            c.tx = cx + Math.cos(c.orbitAngle) * (dist + (i % 3) * 28);
            c.ty = cy + Math.sin(c.orbitAngle) * (dist * 0.75 + (i % 2) * 24);
          } else {
            // Orbit around central MA emblem
            const spin = c.orbitAngle + (elapsed - 450) * 0.0024 * c.orbitSpeed;
            const r = (isMobile ? 64 : c.orbitRadius) + Math.sin(t * 3 + i) * 10;
            c.tx = cx + Math.cos(spin) * r;
            c.ty = cy + Math.sin(spin) * r;
          }
        } else if (activeBoxes.length > 0) {
          // Follow the active constructing elements
          const box = activeBoxes[i % activeBoxes.length];
          const sweepX = box.x + box.w * Math.min(1, Math.max(0.05, box.progress));
          const offsetY = ((i % 3) / 2) * Math.min(box.h, 80);
          c.tx = i % 2 === 0 ? sweepX : box.x + (i % 4 === 1 ? box.w : 0);
          c.ty = Math.min(box.y + box.h, box.y + offsetY + 8);
        } else if (smileyActive && state.smileyAnchor) {
          // Form a smiling face at end of page (2 eyes + curved smile arc)
          const ax = state.smileyAnchor.x;
          const ay = state.smileyAnchor.y;
          const radius = isMobile ? 42 : 66;
          if (i === 0) {
            c.tx = ax - radius * 0.38;
            c.ty = ay - radius * 0.34;
          } else if (i === 1) {
            c.tx = ax + radius * 0.38;
            c.ty = ay - radius * 0.34;
          } else {
            const arcCount = Math.max(1, cursors.length - 2);
            const idx = i - 2;
            const frac = arcCount === 1 ? 0.5 : idx / (arcCount - 1);
            // Smile arc from 22 deg to 158 deg
            const theta = (22 + frac * 136) * (Math.PI / 180);
            c.tx = ax + Math.cos(theta) * radius;
            c.ty = ay + Math.sin(theta) * radius * 0.85;
          }
        } else {
          // Calm ambient floating near viewport edges so content stays crystal-clear
          const edgeSide = i % 2 === 0 ? 0.08 + (i % 3) * 0.04 : 0.92 - (i % 3) * 0.04;
          const baseX = width * edgeSide;
          const baseY = height * (0.16 + ((i * 0.618) % 0.68));
          c.tx = baseX + Math.sin(t * c.driftSpeed + c.driftPhase) * (isMobile ? 16 : 34);
          c.ty = baseY + Math.cos(t * c.driftSpeed * 0.85 + c.driftPhase) * (isMobile ? 18 : 30);

          // Gentle attraction if user hovers nearby
          if (state.pointer.active) {
            const dx = state.pointer.x - c.x;
            const dy = state.pointer.y - c.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 180 * 180 && distSq > 900) {
              c.tx += dx * 0.14;
              c.ty += dy * 0.14;
            }
          }
        }

        // Smooth critically damped steering at 60fps
        const stiffness =
          state.phase === 'intro-burst' || state.phase === 'intro-build' || activeBoxes.length > 0
            ? 9.5
            : smileyActive
              ? 6.5
              : 3.2;
        const alpha = 1 - Math.exp(-stiffness * dt);
        const prevX = c.x;
        const prevY = c.y;
        c.x += (c.tx - c.x) * alpha;
        c.y += (c.ty - c.y) * alpha;

        const mx = c.x - prevX;
        const my = c.y - prevY;
        if (mx * mx + my * my > 0.12) {
          const targetAngle = Math.atan2(my, mx) - 0.35;
          let diff = targetAngle - c.angle;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          c.angle += diff * Math.min(1, dt * 10);
        } else if (smileyActive && state.smileyAnchor) {
          // Point cleanly inward/tangentially along smiley
          const targetAngle = Math.atan2(state.smileyAnchor.y - c.y, state.smileyAnchor.x - c.x);
          c.angle += (targetAngle - c.angle) * Math.min(1, dt * 6);
        }

        const scale = isMobile ? 0.86 : 0.96;
        drawCursorArrow(ctx, c.x, c.y, c.angle, c.color, scale);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion, phase, engineRef]);

  if (reducedMotion || phase === 'skipped') return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="cursor-canvas"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
