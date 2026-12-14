import { Nav, Footer, Arrow, ACTION } from '../site';

export const metadata = {
  title: 'Services: wellness sessions and coaching at Linden',
  description: 'What happens in a 60-minute wellness session and a 50-minute coaching session at Linden, who each one suits, and how to book.',
  openGraph: { title: 'Wellness sessions and coaching at Linden', description: 'What each session includes and how to book it.', type: 'website', images: ['/share.jpg'] },
  twitter: { card: 'summary_large_image' },
};

export default function Services() {
  return (
    <>
      <Nav current="services" />
      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">Wellness sessions and coaching, in detail</h1>
              <p className="hero__lead">Both are one to one. Prices are confirmed on the first call, before you book anything.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="/contact/#enquiry">{ACTION}<Arrow /></a>
              </div>
            </div>
            <div className="hero__media span-6 start-7">
              <img src="/img/room-5793807-1600.jpg" alt="A practitioner's hand resting on a client's lower back over a linen shirt" style={{ '--ly-pos': '45% 50%' }} fetchPriority="high" data-source="pexels-5793807" data-subject="wellness session" />
            </div>
          </div></div>
        </section>

        <section className="section" id="wellness" aria-labelledby="wellness-h">
          <div className="wrap">
            <div className="grid grid--top fill">
              <div className="span-5 stack-6">
                <h2 id="wellness-h">Wellness sessions in the studio</h2>
                <p className="t-lead">An hour on the table with warm linen and slow, hands-on work, planned around what you say in the first ten minutes.</p>
                <ul className="rows">
                  <li><span className="rows__name">Length</span><span className="rows__value" data-assumed>60 min</span></li>
                  <li><span className="rows__name">Where</span><span className="rows__value">The studio</span></li>
                  <li><span className="rows__name">Good for</span><span className="rows__value">Neck and back tension</span></li>
                  <li><span className="rows__name">Price</span><span className="rows__value">On request</span></li>
                </ul>
                <p><a className="link" href="/contact/?interest=wellness#enquiry">Ask about a wellness session</a></p>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <img className="frame__img" src="/img/room-6628473-1600.jpg" alt="Treatment room with a made-up massage table by a tall window" loading="lazy" data-source="pexels-6628473" data-subject="treatment room" />
              </div>
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="coaching" aria-labelledby="coaching-h">
          <div className="wrap">
            <div className="grid grid--top fill">
              <div className="span-5 stack-6">
                <h2 id="coaching-h">One-to-one coaching, in the studio or by video</h2>
                <p className="t-lead">We pick one decision, habit or change and work through it. You leave with one next step in writing.</p>
                <ul className="rows">
                  <li><span className="rows__name">Length</span><span className="rows__value" data-assumed>50 min</span></li>
                  <li><span className="rows__name">Where</span><span className="rows__value">Studio or video call</span></li>
                  <li><span className="rows__name">Good for</span><span className="rows__value">Decisions and routines</span></li>
                  <li><span className="rows__name">Price</span><span className="rows__value">On request</span></li>
                </ul>
                <p><a className="link" href="/contact/?interest=coaching#enquiry">Ask about coaching</a></p>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <img className="frame__img" src="/img/room-7176288-1600.jpg" alt="A coach with a notebook talking with a client" loading="lazy" data-source="pexels-7176288" data-subject="coaching session" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
