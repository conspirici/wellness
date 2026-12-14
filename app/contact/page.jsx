import { Nav, Footer, Arrow, ACTION } from '../site';
import Interest from './interest';

export const metadata = {
  title: 'Contact Linden: send an enquiry about a session',
  description: 'Use the form to ask about a wellness session or one-to-one coaching. You get a reply by email within two working days.',
  openGraph: { title: 'Send an enquiry to Linden', description: 'Ask about a wellness session or coaching.', type: 'website', images: ['/share.jpg'] },
  twitter: { card: 'summary_large_image' },
};

export default function Contact() {
  return (
    <>
      <Nav current="contact" />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">Send an enquiry about a session</h1>
              <p className="hero__lead">Say what you want help with and which days suit you. I reply by email within two working days and suggest a time for a short call.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#enquiry">Write your enquiry<Arrow /></a>
              </div>
            </div>
            <div className="hero__media span-6 start-7">
              <img src="/img/photo-m61880133.webp" alt="Cushions on a window seat under a white blind, a small lamp on the sill" style={{ '--ly-pos': '50% 55%' }} fetchPriority="high" data-source="library-057" data-subject="detail" />
            </div>
          </div></div>
        </section>

        <section className="section ground-surface" id="enquiry" aria-labelledby="enquiry-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-6">
                <h2 id="enquiry-h">Your enquiry</h2>
                <p className="t-lead">Four short fields. Nothing is booked until we have spoken.</p>
              </div>
              {/* shortcut: mailto stand-in until the client's address is known; then set data-endpoint to
                  https://formsubmit.co/ajax/<their email> (confirm FormSubmit's activation email once). */}
              <form className="form span-6 start-7" action="mailto:hello@linden.example" method="post" encType="text/plain" data-endpoint="" data-sent="Your enquiry is in. I reply within two working days." noValidate>
                <input type="hidden" name="_subject" value="New enquiry from the website" />
                <div className="field"><label htmlFor="f-name">Name</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Write your name so I know who to reply to.</p></div>
                <div className="field"><label htmlFor="f-email">Email</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p></div>
                <Interest />
                <div className="field field--full"><label htmlFor="f-message">What you would like help with</label>
                  <textarea id="f-message" name="message" rows={5} required aria-describedby="f-message-err" />
                  <p className="field__error" id="f-message-err" hidden>Write a line or two about what you want help with.</p></div>
                <div className="btn-row"><button className="btn btn--primary" type="submit">{ACTION}</button></div>
                <p className="form__status" role="status" data-form-status></p>
                <p className="t-small muted">Your details are only used to reply to this enquiry.</p>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
