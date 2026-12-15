import React, { useEffect, useRef } from 'react';

type P = {
  x: number; y: number; vx: number; vy: number;
  s: number;        // drawn sprite size (px)
  a: number;        // base alpha
  l: number;        // depth layer 0 far, 1 mid, 2 near
  ph: number;       // phase for sway / twinkle
  sw: number;       // sway amplitude (px)
};

// Soft ember sprite: hot white core -> red glow. Pre-rendered once, drawn cheaply.
// Core is bright enough to stay visible even without additive blending (old iPhones).
const makeSprite = () => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,240,230,1)');
  gr.addColorStop(0.2, 'rgba(255,60,70,0.95)');
  gr.addColorStop(0.55, 'rgba(255,30,50,0.3)');
  gr.addColorStop(1, 'rgba(255,30,50,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return c;
};

// Quality tiers: how many particles to keep compared to the base amount.
const TIER_COUNT = [1, 0.65, 0.4];

export const CyberBackground: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nav = navigator as Navigator & { deviceMemory?: number };
    const reduce = !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Safari has no deviceMemory (undefined) - only treat the phone as weak when we really know it is.
    const cores = nav.hardwareConcurrency || 4;
    const weak = cores <= 2 || (nav.deviceMemory !== undefined && nav.deviceMemory <= 2);

    // Reduce Motion (iPhone setting / Windows "animations off"): do NOT freeze the particles,
    // just make them move gently. A frozen background looked like "particles not working".
    const motionScale = reduce ? 0.8 : 1;

    const sprite = makeSprite();
    let w = 0, h = 0, raf = 0, last = 0, lastDraw = 0;
    let parts: P[] = [];
    let tier = weak ? 1 : 0;
    let additive = tier < 2;
    let costSum = 0, costN = 0, warm = 0;

    // 30fps cap on phones / weak devices (rAF fires at 60Hz, we draw every 2nd frame)
    const capped = () => weak || tier > 0 || window.innerWidth < 700;

    const baseCount = () => (w < 700 ? 30 : w < 1024 ? 40 : 56);
    const targetCount = () => Math.max(8, Math.round(baseCount() * TIER_COUNT[tier]));

    const spawn = (anywhere: boolean): P => {
      const r = Math.random();
      const l = r < 0.5 ? 0 : r < 0.82 ? 1 : 2;
      const speed = [34, 54, 82][l] * motionScale;
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : h + 20,
        vx: (Math.random() - 0.5) * 14 * motionScale,
        vy: -(speed * (0.7 + Math.random() * 0.6)),
        s: [8, 13, 21][l] * (0.8 + Math.random() * 0.5),
        a: [0.6, 0.8, 1][l],
        l,
        ph: Math.random() * Math.PI * 2,
        sw: 6 + Math.random() * 16,
      };
    };

    const syncCount = () => {
      const n = targetCount();
      if (parts.length > n) parts = parts.slice(0, n);
      while (parts.length < n) parts.push(spawn(true));
    };

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = additive ? 'lighter' : 'source-over';
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < -30) { parts[i] = spawn(false); continue; }
        const sway = Math.sin(t / 2600 + p.ph) * p.sw;
        const tw = 0.7 + 0.3 * Math.sin(t / 1400 + p.ph * 2);
        ctx.globalAlpha = p.a * tw;
        ctx.drawImage(sprite, p.x + sway - p.s, p.y - p.s, p.s * 2, p.s * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    // Resize WITHOUT respawning: iOS fires resize every time the URL bar slides in/out,
    // and re-creating the canvas used to wipe every particle (they looked "missing").
    const applySize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, weak ? 1.5 : 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const p of parts) {
        if (p.x > w) p.x = Math.random() * w;
        if (p.y > h + 40) p.y = Math.random() * h;
      }
      syncCount();
      if (document.hidden) draw(0, 0); // canvas was cleared by the resize
    };

    let resizeQueued = false;
    const onResize = () => {
      if (resizeQueued) return;
      resizeQueued = true;
      requestAnimationFrame(() => {
        resizeQueued = false;
        applySize();
      });
    };

    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      if (capped() && t - lastDraw < 28) return;
      const dt = Math.min((t - (last || t)) / 1000, 0.1);
      last = t;
      lastDraw = t;

      const t0 = performance.now();
      draw(t, dt);
      const cost = performance.now() - t0;

      // Judge the device by how long OUR drawing takes (not by frame gaps, which our own
      // 30fps cap would distort). Slow draw => step down one tier, never to zero particles.
      if (warm < 30) { warm++; return; }
      costSum += cost;
      if (++costN >= 60) {
        if (costSum / costN > 5 && tier < TIER_COUNT.length - 1) {
          tier++;
          additive = tier < 2;
          syncCount();
        }
        costSum = 0; costN = 0;
      }
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    applySize();
    parts = [];
    syncCount();
    raf = requestAnimationFrame(frame);

    // iOS Safari: after back/forward cache restore or app switch the rAF loop can stay dead.
    const restart = () => {
      cancelAnimationFrame(raf);
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const onPageShow = () => { applySize(); restart(); };
    // Watchdog: if the loop silently stalls (iOS throttling), kick it again.
    const lastSeen = performance.now();
    const watchdog = window.setInterval(() => {
      if (!document.hidden && performance.now() - lastDraw > 2000 && lastDraw !== 0) restart();
      else if (!document.hidden && lastDraw === 0 && performance.now() - lastSeen > 3000) restart();
    }, 2000);
    // Fallback ticker: if requestAnimationFrame is throttled or paused (in-app browsers, power saving),
    // keep the particles moving from a plain timer.
    const ticker = window.setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      if (now - lastDraw > 250) {
        const dt = Math.min((now - (last || now)) / 1000, 0.1);
        last = now;
        lastDraw = now;
        draw(now, dt);
      }
    }, 100);
    window.addEventListener('pageshow', onPageShow);
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(watchdog);
      window.clearInterval(ticker);
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Light pools: plain gradients (no blur filters) so they stay cheap on weak GPUs */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(45% 45% at 0% 0%, rgba(123,46,218,0.16), transparent 70%), radial-gradient(45% 45% at 100% 100%, rgba(255,51,51,0.09), transparent 70%), radial-gradient(25% 25% at 90% 45%, rgba(255,68,204,0.05), transparent 70%)',
        }}
      />
      {/* Slow breathing heat glow from the bottom */}
      <div className="bg-breathe absolute inset-x-0 bottom-0 h-[55%]" />
      <canvas ref={ref} className="absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.5) 100%)' }}
      />
    </div>
  );
};
