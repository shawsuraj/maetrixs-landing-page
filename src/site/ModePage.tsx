import { Link } from 'react-router-dom';
import { Footer, Join, Nav, scrollToId } from './Chrome';
import { BackdropRings, ringColor } from './Rings';
import { modeBySlug } from './content';
import NotFound from '@/pages/NotFound';

const ModePage = ({ slug }: { slug: string }) => {
  const mode = modeBySlug(slug);
  if (!mode) return <NotFound />;

  return (
    <div className="mx">
      <Nav />
      <main>
        <header className="mx-mode-hero">
          <div className="mx-wrap mx-split">
            <div>
              <Link to="/" className="mx-back">
                Maetrixs for everyone
              </Link>
              <h1 className="mx-h2" style={{ fontSize: 'clamp(40px, 6vw, 72px)', maxWidth: '14ch' }}>
                {mode.title}
              </h1>
              <p className="mx-lead">{mode.lead}</p>
              <p className={`mx-small`} style={{ marginTop: 24 }}>
                {mode.name}: <span className={mode.now ? 'mx-mode__status--now' : undefined}>{mode.status}</span>
              </p>
              <div className="mx-actions">
                <button type="button" className="mx-btn mx-btn--solid" onClick={() => scrollToId('join')}>
                  Join the waitlist
                </button>
              </div>
            </div>

            <div className="mx-moments-stage">
              <BackdropRings />
              <div
              className="mx-moments mx-glass"
              role="img"
              aria-label={`Example moments logged in Maetrixs by someone in the ${mode.name} group`}
            >
              <p className="mx-moments__title">Recent moments</p>
              {mode.moments.map((m, i) => (
                <div className="mx-moment" key={`${m.who}-${i}`}>
                  <span className="mx-week__dot" style={{ color: ringColor[m.ring] }} />
                  <span>
                    <span className="mx-moment__who">{m.who}</span>
                    <span className="mx-moment__what">{m.what}</span>
                  </span>
                  <span className="mx-moment__time">{m.time}</span>
                </div>
              ))}
              </div>
            </div>
          </div>
        </header>

        <section className="mx-section mx-section--tight" aria-label={`What Maetrixs does for ${mode.name}`}>
          <div className="mx-wrap">
            <div className="mx-principles" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginTop: 0 }}>
              {mode.points.map((p) => (
                <div className="mx-principle" key={p.title}>
                  <h2 className="mx-h3">{p.title}</h2>
                  <p className="mx-body">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Join />
      </main>
      <Footer />
    </div>
  );
};

export default ModePage;
