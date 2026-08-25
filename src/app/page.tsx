import FrameSequence from "@/components/FrameSequence";
import type { Cue } from "@/lib/sequences";
import styles from "./page.module.css";

const WHATSAPP = "https://wa.me/919999999999?text=Hi%20TurfHQ%2C%20I%20want%20to%20book%20a%20slot";

/* ---------------------------------------------------------------- cue copy */

const THROW_CUES: Cue[] = [
  {
    from: 0,
    to: 0.44,
    kicker: "TurfHQ · Box Cricket · Noida",
    title: "Are You Ready?",
    sub: "Six players. One cage. Eight floodlights burning a hole in the Noida night. He is steaming in off his full run — and he is not bowling a loosener.",
  },
  {
    from: 0.48,
    to: 0.78,
    kicker: "He leaps",
    title: "Here it comes.",
    sub: "Front arm up, eyes locked on the top of off stump.",
  },
  {
    from: 0.82,
    to: 1,
    kicker: "Released",
    title: "It's already in the air.",
    sub: "Keep scrolling. You're batting next.",
  },
];

const HIT_CUES: Cue[] = [
  {
    from: 0,
    to: 0.3,
    kicker: "The striker is set",
    align: "left",
    title: "He's coming down the track…",
    sub: "Professional synthetic cricket turf under his feet. No divots, no bad hops, no excuses. Whatever happens next, the surface is not the reason.",
  },
  {
    from: 0.34,
    to: 0.64,
    kicker: "Crack",
    align: "left",
    title: "That is middled.",
    sub: "True bounce, ball after ball, over after over. The kind of pitch where a good shot is rewarded and a lazy one is punished — exactly how it should be.",
  },
  {
    from: 0.68,
    to: 1,
    kicker: "And it's climbing",
    align: "left",
    title: "That ball is not coming back.",
    sub: "Cricket kit comes with the booking. Bring your team. We'll bring the bats, the pads, the stumps and the lights.",
  },
];

const MISS_CUES: Cue[] = [
  {
    from: 0,
    to: 0.32,
    kicker: "Deep midwicket is circling",
    align: "right",
    title: "He's under it…",
    sub: "Full flight, under professional LED floodlights. At TurfHQ, 9 PM looks exactly like 9 AM — which is the entire point.",
  },
  {
    from: 0.36,
    to: 0.66,
    kicker: "Oh no",
    align: "right",
    title: "He's put it down!",
    sub: "Somewhere behind him a group chat is already dissecting it in slow motion. Changing rooms, equipment storage, cold refreshments, water and first aid — all right there for the post-mortem.",
  },
  {
    from: 0.7,
    to: 1,
    kicker: "The batsman is grinning",
    align: "right",
    title: "Reprieve at TurfHQ.",
    sub: "One dropped catch, one story your mates will not let go of for a year. This is why people come back — 95% of them, in fact.",
  },
];

const SIX_CUES: Cue[] = [
  {
    from: 0,
    to: 0.44,
    kicker: "Last ball. Six to win.",
    title: "He's given it everything.",
    sub: "The whole ground is watching a red dot climb into a floodlit sky.",
  },
  {
    from: 0.5,
    to: 1,
    kicker: "Into the netting",
    title: "That's a SIX!",
    sub: "Game over. Now go book the rematch.",
  },
];

/* ------------------------------------------------------------------ page */

export default function Home() {
  return (
    <main>
      <header className={styles.header}>
        <a href="#top" className={styles.logo}>
          Turf<span>HQ</span>
        </a>
        <a href={WHATSAPP} className={styles.navCta} target="_blank" rel="noopener noreferrer">
          Book on WhatsApp
        </a>
      </header>

      {/* 1 — HERO: the delivery */}
      <div id="top">
        <FrameSequence id="throw" lengthVh={330} cues={THROW_CUES} intro showLoader eager>
          <div className={styles.scrollHint} aria-hidden>
            <span>Scroll to play</span>
            <span className={styles.scrollLine} />
          </div>
        </FrameSequence>
      </div>

      {/* 2 — BLACK CUT: where and when */}
      <section className={styles.black}>
        <div className={styles.shell}>
          <span className={styles.eyebrow}>Innings break</span>
          <h2 className={styles.bigHead}>
            Do you know where
            <br />
            the game is on?
          </h2>
          <p className={styles.lede}>
            It is on in <strong>Noida</strong>. Sector XX, Uttar Pradesh 201301. Under the lights,
            behind the nets, on a strip of professional turf that does not care whether it is a
            Tuesday morning or a Saturday midnight.
          </p>

          <div className={styles.factRow}>
            <div className={styles.fact}>
              <span className={styles.factLabel}>The ground</span>
              <span className={styles.factValue}>Sector XX, Noida</span>
              <span className={styles.factNote}>Uttar Pradesh 201301</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.factLabel}>First ball / last ball</span>
              <span className={styles.factValue}>6 AM — 11 PM</span>
              <span className={styles.factNote}>Monday to Sunday. No rest day.</span>
            </div>
            <div className={styles.fact}>
              <span className={styles.factLabel}>The toss</span>
              <span className={styles.factValue}>24/7 on WhatsApp</span>
              <span className={styles.factNote}>One message and the slot is yours.</span>
            </div>
          </div>

          <p className={styles.kickline}>
            Now stop reading. There is a batsman waiting and he has picked his shot.
          </p>
        </div>
      </section>

      {/* 3 — THE SHOT */}
      <FrameSequence id="hit" lengthVh={380} cues={HIT_CUES} />

      {/* 4 — LIME CUT: pricing */}
      <section className={styles.lime}>
        <div className={styles.shell}>
          <span className={styles.eyebrowDark}>The asking rate</span>
          <h2 className={styles.bigHeadDark}>
            What&rsquo;s it going
            <br />
            to cost you?
          </h2>
          <p className={styles.ledeDark}>
            Less than the round of drinks afterwards. Here is the full scorecard — no hidden extras,
            no surprise deliveries.
          </p>

          <div className={styles.cards}>
            <article className={styles.card}>
              <span className={styles.cardTag}>Day package</span>
              <p className={styles.cardPrice}>
                ₹1,500<span>/hour</span>
              </p>
              <p className={styles.cardWindow}>6 AM — 6 PM</p>
              <ul className={styles.cardList}>
                <li>Full turf access</li>
                <li>Basic cricket equipment</li>
                <li>Changing room</li>
                <li>Water &amp; first aid</li>
              </ul>
              <p className={styles.cardFor}>
                For the practice grind, the casual XI, the family match and the training session.
              </p>
            </article>

            <article className={`${styles.card} ${styles.cardHero}`}>
              <span className={styles.cardTag}>Night package</span>
              <p className={styles.cardPrice}>
                ₹2,000<span>/hour</span>
              </p>
              <p className={styles.cardWindow}>6 PM — 11 PM</p>
              <ul className={styles.cardList}>
                <li>Professional LED floodlights</li>
                <li>Premium equipment</li>
                <li>Changing room</li>
                <li>Refreshments</li>
              </ul>
              <p className={styles.cardFor}>
                For tournaments, grudge matches, birthdays and every clip that ends up on your feed
                the next morning.
              </p>
              <span className={styles.cardFlag}>Prime time</span>
            </article>

            <article className={styles.card}>
              <span className={styles.cardTag}>Corporate package</span>
              <p className={styles.cardPrice}>
                ₹15,000<span>/full day</span>
              </p>
              <p className={styles.cardWindow}>Team events</p>
              <ul className={styles.cardList}>
                <li>4 hours of gameplay</li>
                <li>Tournament organisation</li>
                <li>Catering &amp; refreshments</li>
                <li>Trophy &amp; certificates</li>
              </ul>
              <p className={styles.cardFor}>
                Not a turf rental. A full event — team-building, coordination, silverware and a
                winning photo.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 5 — THE DROP */}
      <FrameSequence id="miss" lengthVh={380} cues={MISS_CUES} />

      {/* 6 — NAVY CUT: the numbers */}
      <section className={styles.navy}>
        <div className={styles.shell}>
          <span className={styles.eyebrow}>The scoreboard</span>
          <h2 className={styles.bigHead}>
            The numbers
            <br />
            don&rsquo;t sledge.
          </h2>

          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statValue}>4.9</span>
              <span className={styles.statLabel}>Average rating out of 5</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>500+</span>
              <span className={styles.statLabel}>Happy players through the gate</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>1,000+</span>
              <span className={styles.statLabel}>Games played under the lights</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statValue}>95%</span>
              <span className={styles.statLabel}>Come back for the rematch</span>
            </div>
          </div>

          <div className={styles.splitRow}>
            <div>
              <h3 className={styles.subHead}>What&rsquo;s waiting inside the cage</h3>
              <ul className={styles.checkList}>
                <li>Professional synthetic cricket turf</li>
                <li>FIFA-approved artificial grass</li>
                <li>Consistent bounce, every single ball</li>
                <li>Professional LED floodlighting</li>
                <li>Day and night play</li>
                <li>Changing rooms &amp; equipment storage</li>
                <li>Refreshments, water and first aid</li>
              </ul>
            </div>
            <div>
              <h3 className={styles.subHead}>And on the highlight reel</h3>
              <ul className={styles.checkList}>
                <li>200+ photos &amp; videos shot on ground</li>
                <li>50+ match highlights cut and shared</li>
                <li>24/7 booking coverage on WhatsApp</li>
                <li>Corporate tournaments run end to end</li>
              </ul>
              <p className={styles.quote}>
                &ldquo;Turned up for a casual game, left arguing about the third umpire. Best turf in
                Noida, easily.&rdquo;
                <span className={styles.quoteBy}>Verified player · 5 stars</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — THE SIX */}
      <FrameSequence id="six" lengthVh={280} cues={SIX_CUES} />

      {/* 8 — CLOSE */}
      <section className={styles.close}>
        <div className={styles.shell}>
          <h2 className={styles.closeHead}>
            Your slot is
            <br />
            still free.
          </h2>
          <p className={styles.lede}>
            For now. Message us and we will have the lights on and the stumps up before you park.
          </p>
          <div className={styles.ctaRow}>
            <a
              href={WHATSAPP}
              className={styles.ctaPrimary}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on WhatsApp
            </a>
            <a href="tel:+919999999999" className={styles.ctaGhost}>
              +91 XXXXX XXXXX
            </a>
          </div>

          <footer className={styles.footer}>
            <div>
              <span className={styles.logoFoot}>
                Turf<span>HQ</span>
              </span>
              <p className={styles.footNote}>Noida&rsquo;s premium box cricket turf.</p>
            </div>
            <div className={styles.footCols}>
              <div>
                <span className={styles.footLabel}>Ground</span>
                <p>Sector XX, Noida</p>
                <p>Uttar Pradesh 201301</p>
              </div>
              <div>
                <span className={styles.footLabel}>Hours</span>
                <p>Mon — Sun</p>
                <p>6:00 AM — 11:00 PM</p>
              </div>
              <div>
                <span className={styles.footLabel}>Contact</span>
                <p>+91 XXXXX XXXXX</p>
                <p>
                  <a href="mailto:info@turfhq.com">info@turfhq.com</a>
                </p>
              </div>
            </div>
          </footer>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} TurfHQ Box Cricket. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
