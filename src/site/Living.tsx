import { useEffect, useRef, useState } from 'react';

/*
  Crowd: the hero background. People drift. When two stay close they connect,
  and a connection that lasts changes colour: rose, then blue, then violet.
  Your cursor is a person too. Move it and the crowd reaches for you.
*/

const TIERS = [
  [229, 51, 122], // rose: new
  [114, 129, 189], // blue: again
  [122, 90, 245], // violet: deep
] as const;
const MINT = [91, 227, 192] as const;

type Dot = { x: number; y: number; vx: number; vy: number; r: number; live: boolean };

export const Crowd = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    const bonds = new Map<string, number>(); // seconds two dots have stayed close
    const bursts: { x: number; y: number; t: number; c: readonly number[] }[] = [];
    const mouse = { x: -9999, y: -9999, on: false };
    let raf = 0;
    let last = performance.now();
    let visible = true;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(48, (w * h) / 22000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        r: 2 + Math.random() * 2.2,
        live: Math.random() < 0.12,
      }));
      bonds.clear();
    };

    const LINK = 120;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (const d of dots) {
        if (mouse.on) {
          const dx = mouse.x - d.x;
          const dy = mouse.y - d.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 220 && dist > 30) {
            d.vx += (dx / dist) * 22 * dt;
            d.vy += (dy / dist) * 22 * dt;
          }
        }
        d.vx *= 0.995;
        d.vy *= 0.995;
        const sp = Math.hypot(d.vx, d.vy);
        if (sp > 28) {
          d.vx *= 28 / sp;
          d.vy *= 28 / sp;
        }
        if (sp < 4) {
          d.vx += (Math.random() - 0.5) * 6 * dt * 10;
          d.vy += (Math.random() - 0.5) * 6 * dt * 10;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.x < -20) d.x = w + 20;
        if (d.x > w + 20) d.x = -20;
        if (d.y < -20) d.y = h + 20;
        if (d.y > h + 20) d.y = -20;
      }

      // connections
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const a = dots[i];
          const b = dots[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          const key = `${i}-${j}`;
          if (dist < LINK) {
            const before = bonds.get(key) ?? 0;
            const t = before + dt;
            bonds.set(key, t);
            const tier = t > 7 ? 2 : t > 3 ? 1 : 0;
            if (((before <= 3 && t > 3) || (before <= 7 && t > 7)) && bursts.length < 3) {
              bursts.push({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, t: 0, c: TIERS[tier] });
            }
            const c = TIERS[tier];
            const alpha = (1 - dist / LINK) * (0.25 + tier * 0.15);
            ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
            ctx.lineWidth = 1 + tier;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          } else if (bonds.has(key)) {
            bonds.delete(key);
          }
        }
      }

      // links to the visitor
      if (mouse.on) {
        for (const d of dots) {
          const dist = Math.hypot(mouse.x - d.x, mouse.y - d.y);
          if (dist < 160) {
            ctx.strokeStyle = `rgba(91,227,192,${(1 - dist / 160) * 0.55})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(d.x, d.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = 'rgba(91,227,192,0.9)';
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const d of dots) {
        ctx.fillStyle = d.live ? `rgb(${MINT.join(',')})` : 'rgba(51,64,122,0.55)';
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let k = bursts.length - 1; k >= 0; k--) {
        const b = bursts[k];
        b.t += dt;
        const p = b.t / 1.2;
        if (p >= 1) {
          bursts.splice(k, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${b.c[0]},${b.c[1]},${b.c[2]},${1 - p})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 4 + p * 18, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (visible && !reduced) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.on = mouse.y >= 0 && mouse.y <= rect.height;
    };
    const onLeave = () => {
      mouse.on = false;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });

    resize();
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={ref} className="mx-crowd" aria-hidden="true" />;
};

/*
  Night: one night out, told in the colours. The section is tall, the stage sticks,
  and scrolling moves the clock. The whole stage takes on the colour of the moment.
*/

const MOMENTS = [
  {
    time: '18:40',
    key: 'live',
    title: 'You hit Out now.',
    body: 'Mint means live. Three friends nearby see you are around.',
    card: 'You are out near Soho',
    sub: 'Sam and Amara are close',
  },
  {
    time: '19:15',
    key: 'people',
    title: 'You meet Zoe.',
    body: 'Rose means someone new. You tap phones and she joins your circle.',
    card: 'You and Zoe tapped phones',
    sub: 'New in your circle',
  },
  {
    time: '21:30',
    key: 'reward',
    title: 'The bar has a reward running.',
    body: 'Yellow means you earned something. Your seventh new face this month.',
    card: 'Free drink unlocked',
    sub: 'Show this at the bar',
  },
  {
    time: '23:50',
    key: 'streak',
    title: 'Ten minutes to midnight.',
    body: 'Ember means a streak. You and Priya saved week eight just in time.',
    card: 'Streak saved with Priya',
    sub: '8 weeks in a row',
  },
  {
    time: 'Sunday',
    key: 'deep',
    title: 'Your week, wrapped.',
    body: 'Violet means depth. Sam just crossed 200 hours. Close friend.',
    card: 'Sam is now Deep',
    sub: '200 hours together',
  },
] as const;

export const Night = () => {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = Math.min(0.999, Math.max(0, -rect.top / Math.max(1, total)));
      setI(Math.floor(p * MOMENTS.length));
      document.documentElement.classList.toggle('mx-dark-nav', rect.top <= 60 && rect.bottom >= 60);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.documentElement.classList.remove('mx-dark-nav');
    };
  }, []);

  const m = MOMENTS[i];

  return (
    <section ref={ref} className="mx-night" aria-labelledby="night-title" data-moment={m.key}>
      <div className="mx-night__stage">
        <div className="mx-wrap mx-night__grid">
          <div>
            <h2 id="night-title" className="mx-night__kicker">
              One night, in colour
            </h2>
            <p className="mx-night__time" key={m.time}>
              {m.time}
            </p>
            <p className="mx-night__title" key={`t-${m.title}`}>
              {m.title}
            </p>
            <p className="mx-night__body">{m.body}</p>
            <ol className="mx-night__progress" aria-label="Moments in the night">
              {MOMENTS.map((x, n) => (
                <li key={x.time} className={n === i ? 'is-on' : n < i ? 'is-done' : ''} data-moment={x.key}>
                  <span className="sr-only">{x.time}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="mx-phone" aria-hidden="true">
            <div className="mx-phone__screen">
              <div className="mx-phone__glow" />
              <p className="mx-phone__clock">{m.time}</p>
              <div className="mx-phone__note" key={m.card}>
                <span className="mx-phone__dot" />
                <span>
                  <strong>{m.card}</strong>
                  <span>{m.sub}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Readers without scroll effects still get every moment. */}
      <ol className="sr-only">
        {MOMENTS.map((x) => (
          <li key={x.time}>
            {x.time}. {x.title} {x.body}
          </li>
        ))}
      </ol>
    </section>
  );
};
