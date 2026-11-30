import { Link } from 'react-router-dom';
import { Footer, Join, Nav, scrollToId } from '@/site/Chrome';
import { HorizonRings } from '@/site/Rings';
import { modes } from '@/site/content';
import { CircleSim, LiveMap } from '@/site/Interactive';
import { Crowd, Night } from '@/site/Living';

const streaks = [
  { name: 'Sam', weeks: 12, risk: false },
  { name: 'Priya', weeks: 7, risk: true },
  { name: 'Jonah', weeks: 3, risk: false },
];

const unis = [
  'University of Westminster',
  'UCL',
  "King's College London",
  'LSE',
  'Imperial College London',
  'Queen Mary',
  'Brunel University London',
  'City St George’s',
];

const scale = [
  { hours: 0, label: '0 h', name: 'You meet' },
  { hours: 50, label: '50 h', name: 'Casual friend' },
  { hours: 90, label: '90 h', name: 'Friend' },
  { hours: 200, label: '200 h', name: 'Close friend' },
];


const Index = () => (
  <div className="mx">
    <Nav />

    <main>
      {/* Hero */}
      <header className="mx-hero">
        <Crowd />
        <div className="mx-wrap" style={{ width: '100%' }}>
          <div className="mx-hero__copy">
            <h1 className="mx-display">Go out. Tap phones. Keep the streak.</h1>
            <p className="mx-lead">
              Maetrixs is the social fitness tracker. Streaks with your friends, a live map of who is out, and
              leagues for your uni. Every point earned in real life.
            </p>
            <div className="mx-actions">
              <button type="button" className="mx-btn mx-btn--solid" onClick={() => scrollToId('join')}>
                Get early access
              </button>
              <button type="button" className="mx-btn mx-btn--glass" onClick={() => scrollToId('uni')}>
                Put your uni on the board
              </button>
            </div>
            <p className="mx-small" style={{ marginTop: 20 }}>
              Launching in London. Early members get the Founding badge.
            </p>
          </div>
        </div>

        <div className="mx-hero__stage">
          <div className="mx-sun">
            <HorizonRings />
          </div>
          <div className="mx-horizon" />
          <div className="mx-toast mx-glass" aria-hidden="true">
            <span className="mx-toast__burst" />
            <span>
              <strong>You and Amara tapped phones</strong>
              <span className="mx-toast__sub">Streak saved. +40 XP</span>
            </span>
          </div>
          <div className="mx-week mx-glass" role="img" aria-label="Example: friend streaks with Sam, Priya and Jonah">
            <p className="mx-week__title">Your streaks</p>
            {streaks.map((s) => (
              <div className="mx-week__row" key={s.name}>
                <span className="mx-flame" aria-hidden="true" />
                <span>
                  {s.name}
                  {s.risk && <span className="mx-tag">ends tonight</span>}
                </span>
                <span className="mx-week__value">{s.weeks} weeks</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Features as product moments */}
      <section id="how" className="mx-section" aria-labelledby="features-title">
        <div className="mx-wrap">
          <h2 id="features-title" className="mx-h2">
            Your social life, but it finally counts.
          </h2>
          <p className="mx-lead">
            Every coffee, class and night out earns XP. Miss a week with your best friend and the streak breaks.
            Your flat is watching the league.
          </p>
          <ul className="mx-key" aria-label="What the colours mean in Maetrixs">
            <li style={{ ['--k' as string]: 'var(--mx-rose)' }}><i aria-hidden="true" />People you meet</li>
            <li style={{ ['--k' as string]: 'var(--mx-ember)' }}><i aria-hidden="true" />Streaks</li>
            <li style={{ ['--k' as string]: 'var(--mx-mint)' }}><i aria-hidden="true" />Out now</li>
            <li style={{ ['--k' as string]: 'var(--mx-violet)' }}><i aria-hidden="true" />Close friends</li>
            <li style={{ ['--k' as string]: 'var(--mx-sun)' }}><i aria-hidden="true" />Rewards</li>
          </ul>

          <div className="mx-showcase">
            <article className="mx-panel mx-glass mx-panel--wide">
              <div className="mx-panel__copy">
                <h3 className="mx-h3">The map</h3>
                <p className="mx-body">
                  See which friends are out, where your circle hangs out, and which caf&eacute;s have a reward running
                  right now. Hit <strong>Out now</strong> and the friends nearby get the message.
                </p>
              </div>
              <div className="mx-panel__visual">
                <LiveMap />
              </div>
            </article>

            <article className="mx-panel mx-glass">
              <h3 className="mx-h3">Streaks</h3>
              <p className="mx-body">A streak with every friend you meet in person. Weeks in a row. Do not let it break.</p>
              <div className="mx-big mx-big--ember">
                12<span>weeks with Sam</span>
              </div>
            </article>

            <article className="mx-panel mx-glass">
              <h3 className="mx-h3">Daily spark</h3>
              <p className="mx-body">A new real-world challenge every morning. Bonus XP if you pull it off.</p>
              <p className="mx-spark">Get coffee with someone you have not seen in two weeks.</p>
            </article>

            <article className="mx-panel mx-glass">
              <h3 className="mx-h3">Leagues</h3>
              <p className="mx-body">Your flat, your society, your uni. New table every Monday.</p>
              <ol className="mx-league">
                <li>
                  <span>Flat 4B</span>
                  <span>1st</span>
                </li>
                <li>
                  <span>Climbing society</span>
                  <span>2nd</span>
                </li>
                <li>
                  <span>Your course</span>
                  <span>3rd</span>
                </li>
              </ol>
            </article>

            <article className="mx-panel mx-glass">
              <h3 className="mx-h3">Tap phones</h3>
              <p className="mx-body">Met someone? Tap phones and you both keep the moment. Or log it yourself.</p>
              <div className="mx-big mx-big--rose">
                5<span>seconds to log</span>
              </div>
            </article>

            <article className="mx-panel mx-glass">
              <h3 className="mx-h3">Badges</h3>
              <p className="mx-body">Earned out there, shown off in here.</p>
              <ul className="mx-badges">
                <li>Founding member</li>
                <li>First tap</li>
                <li>Night owl</li>
                <li>50 hours with one person</li>
                <li>Met 10 new people in freshers</li>
              </ul>
            </article>

            <article className="mx-panel mx-glass">
              <h3 className="mx-h3">Your week, wrapped</h3>
              <p className="mx-body">
                A card every Sunday with your hours, your top people and your streaks. Built for your story. The big
                one drops every December.
              </p>
            </article>
          </div>
        </div>
      </section>

      <Night />

      {/* Social graph */}
      <section id="circle" className="mx-section mx-section--tight" aria-labelledby="circle-title">
        <div className="mx-wrap">
          <h2 id="circle-title" className="mx-h2">
            Your circle, in colour.
          </h2>
          <p className="mx-lead">
            Every friendship has a colour. Rose when you meet, blue when you keep coming back, violet when they are
            your people. Play a term and watch it happen. Lines get thicker with every hour.
          </p>
          <div className="mx-graph-wrap mx-glass">
            <CircleSim />
          </div>
        </div>
      </section>

      {/* Uni vs uni */}
      <section id="uni" className="mx-section mx-section--tight" aria-labelledby="uni-title">
        <div className="mx-wrap mx-split">
          <div>
            <h2 id="uni-title" className="mx-h2">
              Which London uni is the most social?
            </h2>
            <p className="mx-lead">
              Season one ranks universities by hours spent together in person. The table is empty. The first uni to
              fill it sets the bar.
            </p>
            <div className="mx-actions">
              <button type="button" className="mx-btn mx-btn--solid" onClick={() => scrollToId('join')}>
                Claim a spot for your uni
              </button>
            </div>
          </div>
          <ol className="mx-board mx-glass" aria-label="University league, season one, not started yet">
            {unis.map((u) => (
              <li key={u}>
                <span className="mx-board__name">{u}</span>
                <span className="mx-board__bar" aria-hidden="true" />
                <span className="mx-board__hours">0 h</span>
              </li>
            ))}
            <li className="mx-board__note">Season one opens soon</li>
          </ol>
        </div>
      </section>

      {/* Rewards */}
      <section id="rewards" className="mx-section" aria-labelledby="rewards-title">
        <div className="mx-wrap">
          <h2 id="rewards-title" className="mx-h2">
            Going out pays.
          </h2>
          <p className="mx-lead">Caf&eacute;s, clubs and events reward people who show up. Meet people, unlock perks.</p>
          <div className="mx-tickets">
            <div className="mx-ticket mx-glass">
              <span className="mx-ticket__where">Campus caf&eacute;s</span>
              <span className="mx-ticket__deal">Meet 7 different people, get a free coffee</span>
            </div>
            <div className="mx-ticket mx-glass">
              <span className="mx-ticket__where">Club nights</span>
              <span className="mx-ticket__deal">Come back 4 times, skip the queue</span>
            </div>
            <div className="mx-ticket mx-glass">
              <span className="mx-ticket__where">Conferences</span>
              <span className="mx-ticket__deal">Meet people from 3 different fields, climb the event board</span>
            </div>
          </div>
          <p className="mx-small" style={{ marginTop: 24 }}>
            Run a caf&eacute;, a night or an event?{' '}
            <a href="mailto:shaw@maetrixs.com?subject=Maetrixs%20partner">Partner with Maetrixs</a>.
          </p>
        </div>
      </section>

      <div className="mx-wrap">
        <hr className="mx-rule" />
      </div>

      {/* The science */}
      <section id="hours" className="mx-section" aria-labelledby="hours-title">
        <div className="mx-wrap">
          <h2 id="hours-title" className="mx-h2">
            About 50 hours turns someone you met into a friend.
          </h2>
          <p className="mx-lead">
            That is why Maetrixs counts time together, not followers. Watch every friendship level up.
          </p>
          <div className="mx-scale" role="list" aria-label="Hours together and the friendship they build">
            <div className="mx-scale__axis" aria-hidden="true" />
            {scale.map((s) => (
              <div
                key={s.hours}
                role="listitem"
                className="mx-scale__mark"
                style={{ left: `${(s.hours / 220) * 100}%` }}
              >
                <span className="mx-scale__hours">{s.label}</span>
                <span className="mx-scale__tick" aria-hidden="true" />
                <span className="mx-scale__name">{s.name}</span>
              </div>
            ))}
          </div>
          <p className="mx-small mx-source">
            Estimates from{' '}
            <a
              href="https://news.ku.edu/2018/03/06/study-reveals-number-hours-it-takes-make-friend"
              target="_blank"
              rel="noopener noreferrer"
            >
              Jeffrey Hall, University of Kansas, 2018
            </a>
            .
          </p>
        </div>
      </section>

      {/* Modes */}
      <section id="who" className="mx-section mx-section--tight" aria-labelledby="who-title">
        <div className="mx-wrap">
          <h2 id="who-title" className="mx-h2">
            Starting with students in London.
          </h2>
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
