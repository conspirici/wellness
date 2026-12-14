// Shared nav and footer. Plain <a> links (full page loads) so the kit's scripts start fresh on every page.

export const ACTION = 'Send an enquiry';

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

function Logo() {
  return (
    <a className="nav__logo" href="/">
      <span className="mark" data-mark="dots" aria-hidden="true" />Linden
    </a>
  );
}

export function Nav({ current }) {
  const here = (page) => (current === page ? { 'aria-current': 'page' } : {});
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <Logo />
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="/services/" {...here('services')}>
              Services{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">In the studio</p>
                  <a href="/services/#wellness">Wellness sessions<span>60 minutes, one to one</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Studio or video</p>
                  <a href="/services/#coaching">Coaching<span>50 minutes, one to one</span></a>
                </div>
                <a className="menu-card span-3 start-10" href="/#book">
                  <div className="panel"><img className="frame__img" src="/img/photo-d88-500.webp" alt="Ceramic lamp on a side table in low sun" /></div>
                  <span className="t-card">How booking works</span>
                  <span className="t-small muted">An enquiry, a short call, a first session</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="/#book">Booking</a></div>
          <div className="nav__item"><a className="nav__link" href="/contact/" {...here('contact')}>Contact</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/contact/#enquiry">{ACTION}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Send an enquiry about a first session</h2>
            <p className="t-small muted">I reply by email within two working days.</p>
          </div>
          <a className="btn btn--primary btn--xl" href="/contact/#enquiry">{ACTION}<Arrow /></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <Logo />
              <p className="footer__lede">Wellness sessions and coaching, one to one.</p>
            </div>
            <div className="span-2 footer__col"><h3>Services</h3><ul><li><a href="/services/#wellness">Wellness sessions</a></li><li><a href="/services/#coaching">Coaching</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Booking</h3><ul><li><a href="/#book">How it works</a></li><li><a href="/contact/#enquiry">Enquiry form</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Contact</h3><ul><li><a href="mailto:hello@linden.example">Email</a></li><li><a href="/contact/">Contact page</a></li></ul></div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Linden</span>
            <div className="socials" />
            <span className="credits">Photographs via Pexels and the Taste photo library</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
