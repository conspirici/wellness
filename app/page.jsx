import { Nav, Footer, Arrow, ACTION } from './site';

export const metadata = {
  title: 'Linden: wellness sessions and one-to-one coaching',
  description: 'A small studio for 60-minute wellness sessions and one-to-one coaching, in person or by video. Send an enquiry and get a reply within two working days.',
  openGraph: { title: 'Linden: wellness sessions and one-to-one coaching', description: 'Wellness sessions in the studio and one-to-one coaching, in person or by video.', type: 'website', images: ['/share.jpg'] },
  twitter: { card: 'summary_large_image' },
};

// Voice: plain-practical, first person for the work ("I"), "you" for what the client gets; no virtue words.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">Wellness sessions and one‑to‑one coaching</h1>
              <p className="hero__lead">For people who feel run down or stuck. Come to the studio for a 60-minute session on the table, or book coaching in person or by video.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="/contact/#enquiry">{ACTION}<Arrow /></a>
                <a className="btn btn--secondary" href="/services/">See both services</a>
              </div>
            </div>
            <div className="hero__media span-6 start-7">
              <img src="/img/room-6629555-1600.jpg" alt="Two hands working on the lower back of a client lying on a treatment table" style={{ '--ly-pos': '55% 50%' }} fetchPriority="high" data-source="pexels-6629555" data-subject="wellness session" />
            </div>
          </div></div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h" style={{ '--hm': 2 }}>
          <div className="wrap">
            <div className="grid grid--top fill" data-peek>
              <div className="span-5 stack-6">
                <h2 id="services-h">What you can book. <span className="muted">Each one starts with a short call.</span></h2>
                <ul className="rows">
                  <li data-peek-to="wellness" tabIndex={0}>
                    <span className="rows__name">Wellness session</span>
                    <p>An hour on the table in a warm room, for tension in the neck, back and shoulders.</p>
                    <span className="rows__value" data-assumed>60 min</span>
                  </li>
                  <li data-peek-to="coaching" tabIndex={0}>
                    <span className="rows__name">One-to-one coaching</span>
                    <p>One decision, habit or change, worked through together, with a written next step to take home.</p>
                    <span className="rows__value" data-assumed>50 min</span>
                  </li>
                </ul>
                <p><a className="link" href="/services/">See what each session includes</a></p>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <img className="frame__img" data-peek-for="wellness" src="/img/room-6628473-960.jpg" alt="Treatment room with a made-up massage table by a tall window" data-source="pexels-6628473" data-subject="treatment room" />
                <img className="frame__img" data-peek-for="coaching" src="/img/room-7176288-960.jpg" alt="A coach with a notebook talking with a client" data-source="pexels-7176288" data-subject="coaching session" hidden />
              </div>
            </div>
          </div>
        </section>

        <section className="section statement" id="approach" data-moment="word-highlight" aria-label="How a first session starts">
          <div className="wrap">
            <p className="t-label">How a first session starts</p>
            <p className="mo-wh__text">Every first session opens with ten minutes of talking: where it hurts, what is going on at work and at home, and how you want to feel <strong>when you leave</strong>.</p>
          </div>
        </section>

        <section className="section ground-surface" id="book" aria-labelledby="book-h" style={{ '--hm': 2 }}>
          <div className="wrap">
            <div className="section-head"><h2 id="book-h">Book a first session in 3 steps</h2></div>
            <div className="grid">
              <article className="card card--row span-4">
                <span className="step-num">1</span>
                <h3>Send an enquiry</h3>
                <p>Say which service you want and which days suit you.</p>
                <div className="panel"><img className="frame__img" src="/img/photo-d88-960.webp" alt="Ceramic lamp on a side table in low sun" loading="lazy" data-source="library-057" data-subject="detail" /></div>
              </article>
              <article className="card card--row span-4">
                <span className="step-num">2</span>
                <h3>Have a 15-minute call</h3>
                <p>We check that the session fits what you need, at no charge.</p>
                <div className="panel"><img className="frame__img" src="/img/photo-m61880133-960.webp" alt="Cushions on a window seat under a white blind" loading="lazy" data-source="library-057" data-subject="detail" /></div>
              </article>
              <article className="card card--row span-4">
                <span className="step-num">3</span>
                <h3>Come in or join by video</h3>
                <p>Wellness sessions happen at the studio. Coaching works there or on a video call.</p>
                <div className="panel"><img className="frame__img" src="/img/room-5217850-960.jpg" alt="Coaching room with two armchairs and tall plants" loading="lazy" style={{ objectPosition: '50% 70%' }} data-source="pexels-5217850" data-subject="coaching room" /></div>
              </article>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
