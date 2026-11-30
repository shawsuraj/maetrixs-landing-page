import { Link } from 'react-router-dom';
import { Footer, Join, Nav, scrollToId } from '@/site/Chrome';
import { HorizonRings, MiniRing, ringColor } from '@/site/Rings';
import { modes } from '@/site/content';

const HOURS_MAX = 220;

const scale = [
  { hours: 0, label: '0 h', name: 'You meet' },
  { hours: 50, label: '50 h', name: 'Casual friend' },
  { hours: 90, label: '90 h', name: 'Friend' },
  { hours: 200, label: '200 h', name: 'Close friend' },
];

const week = [
  { ring: 'new' as const, name: 'New', value: '2 people' },
  { ring: 'again' as const, name: 'Again', value: '4 times' },
  { ring: 'deep' as const, name: 'Deep', value: '3 h 20 min' },
];

const principles = [
  {
    title: 'Private by default',
    body: 'Your log is yours. Nobody sees any of it unless you choose to share a moment.',
  },
  {
    title: 'Both people say yes',
    body: 'A moment is shared only when both of you confirm it. Nobody is tracked without knowing.',
  },
  {
    title: 'Kind to people who are not on it',
    body: 'For someone without the app, you keep a first name and a note. No photos, no numbers, no location.',
  },
  {
    title: 'No rankings',
    body: 'Nobody is scored against anyone else. There is no leaderboard of friends.',
  },
  {
    title: 'No ads, no selling data',
    body: 'What you log is never sold and never used to show you ads.',
  },
  {
    title: 'Two minutes a day, at most',
    body: 'No feed and no endless scroll. Log it, close it, go back to your people.',
  },
];

const Index = () => (
  <div className="mx">
    <Nav />

    <main>
      {/* Hero */}
      <header className="mx-hero">
        <div className="mx-wrap" style={{ width: '100%' }}>
          <div className="mx-hero__copy">
            <h1 className="mx-display">Friendship is built in hours.</h1>
            <p className="mx-lead">
              Fitbit counts your steps. Maetrixs counts the time you spend with the people who matter, and
              helps you see them again.
            </p>
            <div className="mx-actions">
              <button type="button" className="mx-btn mx-btn--solid" onClick={() => scrollToId('join')}>
                Join the waitlist
              </button>
              <button type="button" className="mx-btn mx-btn--glass" onClick={() => scrollToId('how')}>
                How it works
              </button>
            </div>
          </div>
        </div>

        <div className="mx-hero__stage">
          <div className="mx-sun">
            <HorizonRings />
          </div>
          <div className="mx-horizon" />
          <div className="mx-week mx-glass" role="img" aria-label="Example of a week in Maetrixs: 2 new people, 4 repeat meets, 3 hours 20 minutes of deep time">
            <p className="mx-week__title">This week</p>
            {week.map((w) => (
              <div className="mx-week__row" key={w.ring}>
                <span className="mx-week__dot" style={{ color: ringColor[w.ring] }} />
                <span>{w.name}</span>
                <span className="mx-week__value">{w.value}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* The hours */}
      <section id="hours" className="mx-section" aria-labelledby="hours-title">
        <div className="mx-wrap">
          <h2 id="hours-title" className="mx-h2">
            About 50 hours turns someone you met into a friend.
          </h2>
          <p className="mx-lead">
            Not likes, not follows. Time together, again and again. Maetrixs makes that time visible, so you
            can see a friendship growing before it slips away.
          </p>

          <div className="mx-scale" role="list" aria-label="Hours together and the friendship they build">
            <div className="mx-scale__axis" aria-hidden="true" />
            {scale.map((s) => (
              <div
                key={s.hours}
                role="listitem"
                className="mx-scale__mark"
                style={{ left: `${(s.hours / HOURS_MAX) * 100}%` }}
              >
                <span className="mx-scale__hours">{s.label}</span>
                <span className="mx-scale__tick" aria-hidden="true" />
                <span className="mx-scale__name">{s.name}</span>
              </div>
            ))}
          </div>

          <p className="mx-small mx-source">
            Estimates from{' '}
            <a href="https://news.ku.edu/2018/03/06/study-reveals-number-hours-it-takes-make-friend" target="_blank" rel="noopener noreferrer">
              Jeffrey Hall, University of Kansas, 2018
            </a>
            .
          </p>
        </div>
      </section>

      <div className="mx-wrap">
        <hr className="mx-rule" />
      </div>

      {/* How it works */}
      <section id="how" className="mx-section" aria-labelledby="how-title">
        <div className="mx-wrap">
          <h2 id="how-title" className="mx-h2">
            Three steps. Ten seconds on your phone.
          </h2>
          <ol className="mx-steps" style={{ listStyle: 'none', padding: 0 }}>
            <li className="mx-step">
              <span className="mx-step__n">1</span>
              <h3 className="mx-h3">Spend time with someone</h3>
              <p className="mx-body">Coffee after a seminar. Dinner with your flat. A long walk. Real time, in person.</p>
            </li>
            <li className="mx-step">
              <span className="mx-step__n">2</span>
              <h3 className="mx-h3">Log it, or tap phones</h3>
              <p className="mx-body">
                Who, how long, how it felt. If they have Maetrixs too, tap phones and you both keep the moment.
              </p>
            </li>
            <li className="mx-step">
              <span className="mx-step__n">3</span>
              <h3 className="mx-h3">Go again</h3>
              <p className="mx-body">
                Your hours add up, person by person. Maetrixs shows who you have not seen in a while, and makes the
                next plan one tap away.
              </p>
            </li>
          </ol>
        </div>
      </section>

      {/* Rings */}
      <section id="rings" className="mx-section mx-section--tight" aria-labelledby="rings-title">
        <div className="mx-wrap mx-split">
          <div>
            <h2 id="rings-title" className="mx-h2">
              Three rings for your week.
            </h2>
            <p className="mx-lead">
              Like the rings on a fitness watch, but for people. They reset every Monday, so one quiet week never
              wipes out what you have built.
            </p>
          </div>
          <ul className="mx-legend">
            <li>
              <MiniRing ring="new" fill={0.62} />
              <div>
                <h3 className="mx-h3">New</h3>
                <p className="mx-body">You met someone new.</p>
              </div>
            </li>
            <li>
              <MiniRing ring="again" fill={0.84} />
              <div>
                <h3 className="mx-h3">Again</h3>
                <p className="mx-body">You saw someone for the second time, or the tenth. This is the one that matters most.</p>
              </div>
            </li>
            <li>
              <MiniRing ring="deep" fill={0.48} />
              <div>
                <h3 className="mx-h3">Deep</h3>
                <p className="mx-body">An hour or more together, one to one, phones down.</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      {/* Principles */}
      <section id="principles" className="mx-section" aria-labelledby="principles-title">
        <div className="mx-wrap">
          <h2 id="principles-title" className="mx-h2">
            Built to be put down.
          </h2>
          <p className="mx-lead">The goal is more time with people, not more time in an app.</p>
          <div className="mx-principles">
            {principles.map((p) => (
              <div className="mx-principle" key={p.title}>
                <h3 className="mx-h3">{p.title}</h3>
                <p className="mx-body">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it is for */}
      <section id="who" className="mx-section mx-section--tight" aria-labelledby="who-title">
        <div className="mx-wrap">
          <h2 id="who-title" className="mx-h2">
            Starting with students in London.
          </h2>
          <p className="mx-lead">
            First term is when the most friendships start, and when the most slip away. We are building with
            students first, then widening out.
          </p>
          <ul className="mx-modes">
            {modes.map((m) => (
              <li className="mx-mode" key={m.slug}>
                <Link to={`/${m.slug}`}>
                  <span className="mx-mode__name">{m.name}</span>
                  <span className="mx-body">{m.summary}</span>
                  <span className={`mx-mode__status${m.now ? ' mx-mode__status--now' : ''}`}>{m.status}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Join />
    </main>

    <Footer />
  </div>
);

export default Index;
