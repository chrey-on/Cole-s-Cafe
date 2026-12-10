import React, { useEffect, useRef } from 'react';
import type { AmbienceId } from '../audio/soundEngine';
import type { PrepStyle } from '../data/menu';

export interface VfxBurstEvent {
  id: number;
  type:
    | 'topping'
    | 'pet'
    | 'swirl'
    | 'serve'
    | 'golden'
    | 'worryPop'
    | 'ianKiss'
    | 'ianSparkle'
    | 'ianNotes'
    | 'ianGlow';
  color?: string;
  x?: number;
  y?: number;
}

interface CafeVfxCanvasProps {
  ambience: AmbienceId;
  showRain: boolean;
  fireplaceEnabled: boolean;
  isHolding: boolean;
  isWarmDish: boolean;
  prepStyle: PrepStyle;
  pourColor: string;
  progress: number;
  burst: VfxBurstEvent | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  kind: 'mote' | 'rain' | 'steam' | 'frost' | 'drop' | 'sparkle' | 'heart' | 'confetti' | 'starArc' | 'note';
  rot: number;
  vRot: number;
}

const MAX_PARTICLES = 120;
const WIDTH = 320;
const HEIGHT = 306;

export const CafeVfxCanvas: React.FC<CafeVfxCanvasProps> = ({
  ambience,
  showRain,
  fireplaceEnabled,
  isHolding,
  isWarmDish,
  prepStyle,
  pourColor,
  progress,
  burst
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const stateRef = useRef({
    ambience,
    showRain,
    fireplaceEnabled,
    isHolding,
    isWarmDish,
    prepStyle,
    pourColor,
    progress
  });
  const lastBurstIdRef = useRef<number>(0);

  stateRef.current = {
    ambience,
    showRain,
    fireplaceEnabled,
    isHolding,
    isWarmDish,
    prepStyle,
    pourColor,
    progress
  };

  const pushParticle = (p: Particle) => {
    const pool = particlesRef.current;
    if (pool.length >= MAX_PARTICLES) {
      pool.shift();
    }
    pool.push(p);
  };

  // Trigger burst events
  useEffect(() => {
    if (!burst || burst.id === lastBurstIdRef.current) return;
    lastBurstIdRef.current = burst.id;

    if (burst.type === 'worryPop') {
      const bx = burst.x ?? 66;
      const by = burst.y ?? 92;
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
        const speed = 1.1 + Math.random() * 1.9;
        pushParticle({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          size: 4 + Math.random() * 2.5,
          alpha: 1,
          life: 0,
          maxLife: 38 + Math.random() * 12,
          color: i % 2 === 0 ? '#fde047' : '#fbcfe8',
          kind: 'sparkle',
          rot: Math.random() * Math.PI,
          vRot: 0.12
        });
      }
    } else if (burst.type === 'topping') {
      for (let i = 0; i < 12; i++) {
        const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.3;
        const speed = 1.2 + Math.random() * 1.8;
        pushParticle({
          x: 132 + (Math.random() * 24 - 12),
          y: 222 + (Math.random() * 14 - 7),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: 3.5 + Math.random() * 2.5,
          alpha: 1,
          life: 0,
          maxLife: 34 + Math.random() * 14,
          color: burst.color || '#fbbf24',
          kind: 'sparkle',
          rot: Math.random() * Math.PI,
          vRot: 0.1
        });
      }
    } else if (burst.type === 'pet') {
      for (let i = 0; i < 5; i++) {
        pushParticle({
          x: 245 + (Math.random() * 42 - 21),
          y: 175 + (Math.random() * 12 - 6),
          vx: (Math.random() - 0.5) * 0.8,
          vy: -1.1 - Math.random() * 0.7,
          size: 8 + Math.random() * 4,
          alpha: 1,
          life: 0,
          maxLife: 52 + Math.random() * 14,
          color: i % 2 === 0 ? '#fb7185' : '#f472b6',
          kind: 'heart',
          rot: (Math.random() - 0.5) * 0.3,
          vRot: 0.01
        });
      }
    } else if (burst.type === 'swirl') {
      for (let i = 0; i < 16; i++) {
        const a = (Math.PI * 2 * i) / 16;
        pushParticle({
          x: 132 + Math.cos(a) * 28,
          y: 224 + Math.sin(a) * 10,
          vx: Math.cos(a + 1.2) * 1.1,
          vy: -0.6 - Math.random() * 0.8,
          size: 3 + Math.random() * 2,
          alpha: 1,
          life: 0,
          maxLife: 32,
          color: '#fde68a',
          kind: 'sparkle',
          rot: 0,
          vRot: 0.12
        });
      }
    } else if (burst.type === 'serve' || burst.type === 'golden') {
      const count = burst.type === 'golden' ? 32 : 20;
      const palette = burst.type === 'golden'
        ? ['#fbbf24', '#fde047', '#f59e0b', '#fffbeb']
        : ['#fb7185', '#fbbf24', '#4ade80', '#60a5fa'];

      for (let i = 0; i < count; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
        const speed = 2.2 + Math.random() * 2.8;
        pushParticle({
          x: 132 + (Math.random() * 20 - 10),
          y: 220,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 0.8,
          size: 4 + Math.random() * 3,
          alpha: 1,
          life: 0,
          maxLife: 60 + Math.random() * 24,
          color: palette[i % palette.length],
          kind: 'confetti',
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.2
        });
      }
      // Flying star arc toward Star Jar on left (x: 34, y: 244)
      pushParticle({
        x: 132,
        y: 220,
        vx: -2.4,
        vy: -3.1,
        size: 10,
        alpha: 1,
        life: 0,
        maxLife: 42,
        color: '#fbbf24',
        kind: 'starArc',
        rot: 0,
        vRot: 0.15
      });
    } else if (burst.type === 'ianKiss') {
      for (let i = 0; i < 9; i++) {
        pushParticle({
          x: 248 + (Math.random() * 44 - 22),
          y: 170 + (Math.random() * 18 - 9),
          vx: (Math.random() - 0.5) * 1.4,
          vy: -1.4 - Math.random() * 0.9,
          size: 8 + Math.random() * 4.5,
          alpha: 1,
          life: 0,
          maxLife: 56 + Math.random() * 14,
          color: i % 2 === 0 ? '#fb7185' : '#e11d48',
          kind: 'heart',
          rot: (Math.random() - 0.5) * 0.4,
          vRot: 0.02
        });
      }
    } else if (burst.type === 'ianSparkle') {
      for (let i = 0; i < 16; i++) {
        const angle = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
        const speed = 1.4 + Math.random() * 2.1;
        pushParticle({
          x: 254,
          y: 185,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: 4.5 + Math.random() * 3,
          alpha: 1,
          life: 0,
          maxLife: 44 + Math.random() * 14,
          color: i % 2 === 0 ? '#fbbf24' : '#fde047',
          kind: 'sparkle',
          rot: Math.random() * Math.PI,
          vRot: 0.14
        });
      }
    } else if (burst.type === 'ianNotes') {
      const noteColors = ['#fb7185', '#f59e0b', '#38bdf8', '#a855f7'];
      for (let i = 0; i < 7; i++) {
        pushParticle({
          x: 236 + Math.random() * 48,
          y: 178 + (Math.random() * 16 - 8),
          vx: (Math.random() - 0.5) * 1.1,
          vy: -1.2 - Math.random() * 0.7,
          size: 13 + Math.random() * 3,
          alpha: 1,
          life: 0,
          maxLife: 58 + Math.random() * 12,
          color: noteColors[i % noteColors.length],
          kind: 'note',
          rot: (Math.random() - 0.5) * 0.35,
          vRot: 0.015
        });
      }
    } else if (burst.type === 'ianGlow') {
      for (let i = 0; i < 12; i++) {
        const a = (Math.PI * 2 * i) / 12;
        pushParticle({
          x: 254 + Math.cos(a) * 26,
          y: 185 + Math.sin(a) * 22,
          vx: Math.cos(a) * 0.85,
          vy: Math.sin(a) * 0.75 - 0.6,
          size: i % 2 === 0 ? 7 : 4.5,
          alpha: 1,
          life: 0,
          maxLife: 48,
          color: i % 2 === 0 ? '#fb7185' : '#fde047',
          kind: i % 2 === 0 ? 'heart' : 'sparkle',
          rot: 0,
          vRot: 0.08
        });
      }
    }
  }, [burst]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = WIDTH * dpr;
    canvas.height = HEIGHT * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let tick = 0;
    let paused = document.hidden;

    const onVisibility = () => {
      paused = document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibility);

    const drawHeart = (x: number, y: number, s: number, rot: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s * 0.5, -s * 0.3, -s, s * 0.25, 0, s);
      ctx.bezierCurveTo(s, s * 0.25, s * 0.5, -s * 0.3, 0, s * 0.3);
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (x: number, y: number, r: number, rot: number, color: string, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.38), Math.sin(a + Math.PI / 4) * (r * 0.38));
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (paused) return;
      tick++;

      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      const {
        ambience: amb,
        showRain: rainActive,
        fireplaceEnabled: fireActive,
        isHolding: holding,
        isWarmDish: warm,
        prepStyle: pStyle,
        pourColor: pCol,
        progress: pct
      } = stateRef.current;

      // Soft warm fairy-light bokeh halos in Rainy Night & Golden Hour
      if (amb === 'night' || amb === 'golden') {
        const bulbs = [36, 98, 160, 224, 286];
        const glowAlpha = amb === 'night' ? 0.28 + Math.sin(tick * 0.04) * 0.06 : 0.16;
        bulbs.forEach((bx, idx) => {
          const by = 14 + (idx % 2) * 5;
          const g = ctx.createRadialGradient(bx, by, 1, bx, by, 15);
          g.addColorStop(0, `rgba(254, 240, 138, ${glowAlpha})`);
          g.addColorStop(1, 'rgba(254, 240, 138, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(bx, by, 15, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // 1. Spawn continuous ambience particles
      if (rainActive) {
        if (tick % 3 === 0) {
          pushParticle({
            x: 16 + Math.random() * 116,
            y: 48,
            vx: -0.7,
            vy: 3.6 + Math.random() * 1.4,
            size: 9 + Math.random() * 5,
            alpha: 0.65,
            life: 0,
            maxLife: 28,
            color: '#bae6fd',
            kind: 'rain',
            rot: 0,
            vRot: 0
          });
        }
      } else if (tick % 16 === 0) {
        pushParticle({
          x: 20 + Math.random() * 280,
          y: 40 + Math.random() * 160,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.25 - Math.random() * 0.2,
          size: amb === 'golden' ? 3.2 : 2.4,
          alpha: 0.55,
          life: 0,
          maxLife: 90,
          color: amb === 'golden' ? '#fde047' : '#ffffff',
          kind: 'mote',
          rot: 0,
          vRot: 0
        });
      }

      if (fireActive && tick % 18 === 0) {
        pushParticle({
          x: 20 + Math.random() * 280,
          y: 268 + Math.random() * 28,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -0.55 - Math.random() * 0.45,
          size: 2.3 + Math.random() * 1.4,
          alpha: 0.72,
          life: 0,
          maxLife: 62,
          color: tick % 36 === 0 ? '#fb923c' : '#fde047',
          kind: 'mote',
          rot: 0,
          vRot: 0
        });
      }

      // 2. Active Pouring / Warming / Tossing VFX
      if (holding) {
        if (pStyle === 'warm') {
          const grad = ctx.createRadialGradient(132, 238, 6, 132, 238, 64);
          grad.addColorStop(0, 'rgba(251, 191, 36, 0.32)');
          grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(68, 174, 128, 110);
          if (tick % 2 === 0) {
            pushParticle({
              x: 108 + Math.random() * 48,
              y: 248,
              vx: (Math.random() - 0.5) * 0.6,
              vy: -1.4 - Math.random() * 0.8,
              size: 3.2 + Math.random() * 1.8,
              alpha: 0.9,
              life: 0,
              maxLife: 36,
              color: tick % 4 === 0 ? '#fde68a' : '#fbbf24',
              kind: 'drop',
              rot: 0,
              vRot: 0
            });
          }
        } else if (pStyle === 'pour' || pStyle === 'layer') {
          if (tick % 2 === 0) {
            pushParticle({
              x: 110 + Math.random() * 10,
              y: 146,
              vx: 0.72 + Math.random() * 0.28,
              vy: 2.6 + Math.random() * 0.9,
              size: 3.6 + Math.random() * 1.8,
              alpha: 0.92,
              life: 0,
              maxLife: 25,
              color: pCol,
              kind: 'drop',
              rot: 0,
              vRot: 0
            });
          }
          if (tick % 6 === 0) {
            pushParticle({
              x: 122 + Math.random() * 20,
              y: 202 + Math.random() * 8,
              vx: (Math.random() - 0.5) * 1.4,
              vy: -0.9 - Math.random() * 0.5,
              size: 2.8,
              alpha: 0.85,
              life: 0,
              maxLife: 18,
              color: '#fffbeb',
              kind: 'sparkle',
              rot: 0,
              vRot: 0.1
            });
          }
        } else if (tick % 3 === 0) {
          pushParticle({
            x: 106 + Math.random() * 52,
            y: 162,
            vx: (Math.random() - 0.5) * 0.5,
            vy: 1.8 + Math.random() * 0.8,
            size: 3.2,
            alpha: 0.9,
            life: 0,
            maxLife: 24,
            color: pCol,
            kind: 'sparkle',
            rot: 0,
            vRot: 0.1
          });
        }
      }

      // 3. Dish state VFX: Steam (warm) or Frost Sparkles (chilled)
      if (pct >= 50) {
        if (warm && tick % 10 === 0) {
          pushParticle({
            x: 118 + Math.random() * 32,
            y: 196,
            vx: (Math.random() - 0.5) * 0.35,
            vy: -0.9 - Math.random() * 0.4,
            size: 7 + Math.random() * 5,
            alpha: 0.45,
            life: 0,
            maxLife: 56,
            color: '#ffffff',
            kind: 'steam',
            rot: Math.random() * Math.PI,
            vRot: 0.02
          });
        } else if (!warm && tick % 14 === 0) {
          pushParticle({
            x: 102 + Math.random() * 64,
            y: 186 + Math.random() * 44,
            vx: 0,
            vy: -0.25,
            size: 4 + Math.random() * 2.5,
            alpha: 0.9,
            life: 0,
            maxLife: 40,
            color: '#bae6fd',
            kind: 'frost',
            rot: 0,
            vRot: 0.05
          });
        }
      }

      // 4. Update & draw all particles
      const pool = particlesRef.current;
      for (let i = pool.length - 1; i >= 0; i--) {
        const p = pool[i];
        p.life++;
        if (p.life >= p.maxLife) {
          pool.splice(i, 1);
          continue;
        }

        const t = p.life / p.maxLife;
        const fade = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;

        if (p.kind === 'confetti') {
          p.vy += 0.11;
        } else if (p.kind === 'starArc') {
          p.vy += 0.14;
        } else if (p.kind === 'drop' && (pStyle === 'pour' || pStyle === 'layer')) {
          p.vy += 0.12;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;

        const alpha = Math.max(0, Math.min(1, p.alpha * fade));

        if (p.kind === 'rain') {
          // Clip rain visually inside window bounds (x: 16..136, y: 46..154)
          if (p.y > 154) {
            pool.splice(i, 1);
            continue;
          }
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 2, p.y + p.size);
          ctx.stroke();
          ctx.restore();
        } else if (p.kind === 'mote' || p.kind === 'drop') {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'steam') {
          ctx.save();
          ctx.globalAlpha = alpha * 0.55;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x + Math.sin(p.life * 0.12) * 3, p.y, p.size * (0.7 + t * 0.5), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'frost' || p.kind === 'sparkle' || p.kind === 'starArc') {
          drawStar(p.x, p.y, p.size, p.rot, p.color, alpha);
        } else if (p.kind === 'heart') {
          drawHeart(p.x, p.y, p.size, p.rot, p.color, alpha);
        } else if (p.kind === 'note') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.font = `bold ${Math.round(p.size)}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(Math.round(p.x) % 2 === 0 ? '♪' : '♫', 0, 0);
          ctx.restore();
        } else if (p.kind === 'confetti') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      className="pointer-events-none absolute inset-0 w-full h-full z-20"
    />
  );
};
