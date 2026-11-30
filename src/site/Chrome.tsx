import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CONTACT_EMAIL, JOIN_MAILTO, modes } from './content';
import { BackdropRings } from './Rings';
import { Wordmark } from './Logo';

/* HashRouter owns the URL hash, so in-page links scroll by id instead. */
export const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
};

export const Nav = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onHome = pathname === '/';

  const go = (id: string) => {
    if (onHome) {
      scrollToId(id);
    } else {
      navigate('/');
      setTimeout(() => scrollToId(id), 60);
    }
  };

  return (
    <nav className="mx-nav" aria-label="Main">
      <div className="mx-nav__bar mx-glass">
        <Link to="/" className="mx-wordmark" onClick={() => onHome && window.scrollTo({ top: 0 })}>
          <Wordmark />
        </Link>
        <div className="mx-nav__links">
          <button type="button" className="mx-nav__link" onClick={() => go('how')}>
            How it works
          </button>
          <button type="button" className="mx-nav__link" onClick={() => go('rewards')}>
            Rewards
          </button>
          <button type="button" className="mx-btn mx-btn--solid" onClick={() => scrollToId('join')}>
            Get early access
          </button>
        </div>
      </div>
    </nav>
  );
};

export const Join = () => (
  <section id="join" className="mx-section mx-section--tight" aria-labelledby="join-title">
    <div className="mx-wrap mx-join-stage">
      <BackdropRings />
      <div className="mx-join mx-glass">
        <div>
          <h2 id="join-title" className="mx-h2">
            Be first in your uni.
          </h2>
          <p className="mx-body">
            Maetrixs opens to London students first. Email us your uni and you are on the list. Early members
            get the Founding badge and start season one ahead.
          </p>
        </div>
        <div>
          <div className="mx-actions">
            <a className="mx-btn mx-btn--solid" href={JOIN_MAILTO}>
              Email to get early access
            </a>
          </div>
          <p className="mx-small mx-join__note">
            Opens your email app, addressed to {CONTACT_EMAIL}
          </p>
        </div>
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer className="mx-footer">
    <div className="mx-wrap">
      <div className="mx-footer__row">
        <div>
          <Link to="/" className="mx-wordmark" style={{ fontSize: 24 }}>
            <Wordmark />
          </Link>
          <p className="mx-small" style={{ margin: '6px 0 0' }}>
            The social fitness tracker. Made in London.
          </p>
        </div>
        <div className="mx-footer__links">
          {modes.map((m) => (
            <Link key={m.slug} to={`/${m.slug}`}>
              {m.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="mx-footer__row" style={{ marginTop: 40 }}>
        <div className="mx-footer__links">
          <a href="https://instagram.com/maetrixs.app" rel="noopener noreferrer" target="_blank">
            Instagram
          </a>
          <a href="https://www.linkedin.com/company/maetrixs" rel="noopener noreferrer" target="_blank">
            LinkedIn
          </a>
          <a href="https://x.com/materixs" rel="noopener noreferrer" target="_blank">
            X
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <p className="mx-small" style={{ margin: 0 }}>
          © {new Date().getFullYear()} Maetrixs
        </p>
      </div>
    </div>
  </footer>
);
