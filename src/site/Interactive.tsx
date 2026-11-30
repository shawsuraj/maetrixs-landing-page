import { useEffect, useMemo, useRef, useState } from 'react';

/*
  Live pieces of the home page.
  CircleSim: a term of friendships, simulated. Drag the weeks and watch people move closer and change colour.
  LiveMap: hit Out now and nearby friends drift toward you.
*/

type Tier = 'new' | 'again' | 'deep';

/* Thresholds follow Hall (2018): about 50 hours for a casual friend, about 200 for a close one. */
const tierOf = (h: number): Tier => (h >= 200 ? 'deep' : h >= 50 ? 'again' : 'new');
const TIER_NAME: Record<Tier, string> = { new: 'New', again: 'Again', deep: 'Deep' };
const RADIUS: Record<Tier, number> = { deep: 72, again: 118, new: 162 };
const SIZE: Record<Tier, number> = { deep: 15, again: 12, new: 9 };

type Person = { id: string; name: string; start: number; rate: number; angle: number; live?: boolean; joined: number };

const SEED: Person[] = [
  { id: 'sam', name: 'Sam', start: 120, rate: 9, angle: 215, live: true, joined: 0 },
  { id: 'priya', name: 'Priya', start: 160, rate: 6, angle: 330, joined: 0 },
  { id: 'leo', name: 'Leo', start: 60, rate: 4, angle: 268, joined: 0 },
  { id: 'jonah', name: 'Jonah', start: 30, rate: 11, angle: 30, joined: 0 },
  { id: 'amara', name: 'Amara', start: 8, rate: 8, angle: 150, live: true, joined: 0 },
  { id: 'kai', name: 'Kai', start: 2, rate: 1, angle: 185, joined: 0 },
  { id: 'zoe', name: 'Zoe', start: 0, rate: 6, angle: 305, live: true, joined: 0 },
  { id: 'ana', name: 'Ana', start: 4, rate: 2, angle: 95, joined: 0 },
];

const NEW_NAMES = ['Ravi', 'Mia', 'Tom', 'Esi', 'Noor', 'Ben', 'Lin', 'Ola', 'Sid', 'Fern'];
const CX = 210;
const CY = 175;
const WEEKS = 12;

const hoursAt = (p: Person, week: number) => Math.max(0, p.start + p.rate * Math.max(0, week - p.joined));

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const CircleSim = () => {
  const [week, setWeek] = useState(0);
  const [people, setPeople] = useState<Person[]>(SEED);
  const [focus, setFocus] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const pos = useRef<Record<string, { x: number; y: number; r: number }>>({});
  const [, force] = useState(0);
  const added = useRef(0);

  const targets = useMemo(
    () =>
      people.map((p) => {
        const h = hoursAt(p, week);
        const t = tierOf(h);
        const wobble = ((p.angle * 7) % 13) - 6;
        const rad = ((p.angle + wobble * 0.3) * Math.PI) / 180;
        const dist = RADIUS[t] + wobble;
        return { p, h, t, x: CX + Math.cos(rad) * dist, y: CY + Math.sin(rad) * dist * 0.82, r: SIZE[t] };
      }),
    [people, week],
  );

  /* Ease every node toward its target. Cheap, smooth, and stops when settled. */
  useEffect(() => {
    let raf = 0;
    const reduced = prefersReduced();
    let frames = 0;
    const step = () => {
      frames += 1;
      let moving = false;
      for (const t of targets) {
        const cur = pos.current[t.p.id] ?? { x: CX, y: CY, r: 0 };
        const k = reduced ? 1 : 0.12;
        const nx = cur.x + (t.x - cur.x) * k;
        const ny = cur.y + (t.y - cur.y) * k;
        const nr = cur.r + (t.r - cur.r) * k;
        if (Math.abs(nx - t.x) + Math.abs(ny - t.y) + Math.abs(nr - t.r) > 0.2) moving = true;
        pos.current[t.p.id] = { x: nx, y: ny, r: nr };
      }
      /* Push overlapping people apart so labels stay readable. */
      const ids = targets.map((t) => t.p.id);
      for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) {
          const a = pos.current[ids[i]];
          const b = pos.current[ids[j]];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 0.01;
          const min = a.r + b.r + 26;
          if (d < min) {
            const push = (min - d) / 2;
            a.x -= (dx / d) * push;
            a.y -= (dy / d) * push;
            b.x += (dx / d) * push;
            b.y += (dy / d) * push;
          }
        }
      }
      force((n) => n + 1);
      if (moving && frames < 200) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [targets]);

  /* Play a term: one week every 700 ms. */
  useEffect(() => {
    if (!playing) return;
    if (week >= WEEKS) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setWeek((w) => Math.min(WEEKS, w + 1)), 700);
    return () => window.clearTimeout(id);
  }, [playing, week]);

  const tap = () => {
    const name = NEW_NAMES[added.current % NEW_NAMES.length];
    added.current += 1;
    const angle = (added.current * 137.5 + 20) % 360;
    setPeople((ps) => [...ps, { id: `n${added.current}`, name, start: 0, rate: 3 + (added.current % 4) * 3, angle, joined: week }]);
    setFocus(`n${added.current}`);
  };

  const counts = targets.reduce(
    (a, t) => ({ ...a, [t.t]: a[t.t] + 1, hours: a.hours + t.h }),
    { new: 0, again: 0, deep: 0, hours: 0 } as Record<Tier | 'hours', number>,
  );
  const focused = targets.find((t) => t.p.id === focus);

  return (
    <div className="mx-sim">
      <svg viewBox="0 0 420 350" className="mx-graph" role="img" aria-label={`Example circle at week ${week}: ${counts.deep} deep, ${counts.again} again, ${counts.new} new`}>
        <ellipse cx={CX} cy={CY} rx={RADIUS.deep} ry={RADIUS.deep * 0.82} className="mx-graph__orbit" />
        <ellipse cx={CX} cy={CY} rx={RADIUS.again} ry={RADIUS.again * 0.82} className="mx-graph__orbit" />
        <ellipse cx={CX} cy={CY} rx={RADIUS.new} ry={RADIUS.new * 0.82} className="mx-graph__orbit" />
        {targets.map(({ p, h }) => {
          const c = pos.current[p.id];
          if (!c) return null;
          return (
            <line key={`e-${p.id}`} x1={CX} y1={CY} x2={c.x} y2={c.y} className="mx-graph__edge" strokeWidth={1 + Math.min(9, h / 30)} />
          );
        })}
        {targets.map(({ p, h, t }) => {
          const c = pos.current[p.id];
          if (!c) return null;
          const on = focus === p.id;
          return (
            <g
              key={p.id}
              className={`mx-graph__person${on ? ' is-on' : ''}`}
              tabIndex={0}
              role="button"
              aria-label={`${p.name}, ${Math.round(h)} hours, ${TIER_NAME[t]}`}
              onMouseEnter={() => setFocus(p.id)}
              onFocus={() => setFocus(p.id)}
              onClick={() => setFocus(p.id)}
            >
              {p.live && <circle cx={c.x} cy={c.y} r={c.r + 6} className="mx-graph__live" />}
              <circle cx={c.x} cy={c.y} r={Math.max(0.1, c.r)} className={`mx-graph__node mx-graph__node--${t}`} />
              <text x={c.x} y={c.y + c.r + (p.live ? 22 : 16)} textAnchor="middle" className="mx-graph__label">
                {p.name}
              </text>
            </g>
          );
        })}
        <circle cx={CX} cy={CY} r={24} className="mx-graph__me" />
        <text x={CX} y={CY + 4} textAnchor="middle" className="mx-graph__me-label">
          You
        </text>
      </svg>

      <div className="mx-sim__panel">
        <p className="mx-sim__readout" aria-live="polite">
          {focused ? (
            <>
              <strong>{focused.p.name}</strong> {Math.round(focused.h)} hours together.{' '}
              <span className={`mx-chip mx-chip--${focused.t}`}>{TIER_NAME[focused.t]}</span>
            </>
          ) : (
            'Tap a person to see your hours together.'
          )}
        </p>
        <label className="mx-sim__week">
          <span>
            Week <strong>{week}</strong> of term
          </span>
          <input
            type="range"
            min={0}
            max={WEEKS}
            step={1}
            value={week}
            onChange={(e) => {
              setPlaying(false);
              setWeek(Number(e.target.value));
            }}
          />
        </label>
        <div className="mx-sim__buttons">
          <button
            type="button"
            className="mx-btn mx-btn--solid mx-btn--sm"
            onClick={() => {
              if (week >= WEEKS) setWeek(0);
              setPlaying((v) => !v);
            }}
          >
            {playing ? 'Pause' : week >= WEEKS ? 'Replay the term' : 'Play the term'}
          </button>
          <button type="button" className="mx-btn mx-btn--glass mx-btn--sm" onClick={tap}>
            Tap phones with someone
          </button>
        </div>
        <dl className="mx-sim__stats">
          <div>
            <dt>Deep</dt>
            <dd className="mx-ink--violet">{counts.deep}</dd>
          </div>
          <div>
            <dt>Again</dt>
            <dd className="mx-ink--again">{counts.again}</dd>
          </div>
          <div>
            <dt>New</dt>
            <dd className="mx-ink--rose">{counts.new}</dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>{Math.round(counts.hours)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
};

/* ---------- Map ---------- */

const FRIENDS = [
  { id: 'a', x: 80, y: 60 },
  { id: 'b', x: 300, y: 120 },
  { id: 'c', x: 160, y: 220 },
];
const ME = { x: 190, y: 140 };

export const LiveMap = () => {
  const [out, setOut] = useState(false);
  return (
    <>
      <svg viewBox="0 0 360 260" className={`mx-map${out ? ' is-out' : ''}`} aria-hidden="true" focusable="false">
        <path d="M0 70 C 80 60, 140 110, 220 96 S 330 60, 360 80" className="mx-map__street" />
        <path d="M0 180 C 90 170, 170 210, 260 190 S 340 160, 360 170" className="mx-map__street" />
        <path d="M110 0 C 120 80, 90 160, 130 260" className="mx-map__street" />
        <path d="M250 0 C 240 90, 280 170, 250 260" className="mx-map__street" />
        <path d="M30 120 h70 v40 h-70z" className="mx-map__park" />
        <circle cx={ME.x} cy={ME.y} r="46" className="mx-map__pulse" />
        {out && <circle cx={ME.x} cy={ME.y} r="20" className="mx-map__ping" />}
        <circle cx={ME.x} cy={ME.y} r="9" className="mx-map__me" />
        {FRIENDS.map((f) => {
          const dx = out ? (ME.x - f.x) * 0.45 : 0;
          const dy = out ? (ME.y - f.y) * 0.45 : 0;
          return (
            <circle
              key={f.id}
              cx={f.x}
              cy={f.y}
              r="6"
              className="mx-map__friend"
              style={{ transform: `translate(${dx}px, ${dy}px)` }}
            />
          );
        })}
        <rect x="270" y="196" width="18" height="18" rx="5" className="mx-map__venue" />
      </svg>
      <button type="button" className={`mx-pill mx-glass mx-outnow${out ? ' is-on' : ''}`} aria-pressed={out} onClick={() => setOut((v) => !v)}>
        <span className="mx-live" aria-hidden="true" />
        {out ? '3 friends nearby got your ping' : 'Tap: I am out now'}
      </button>
    </>
  );
};
