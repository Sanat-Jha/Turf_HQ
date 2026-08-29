import Link from "next/link";
import type { Metadata } from "next";
import CountUp from "@/components/CountUp";
import FrameSequence from "@/components/FrameSequence";
import GlideText from "@/components/GlideText";
import ImageStage from "@/components/ImageStage";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import TileCurtain from "@/components/TileCurtain";
import type { Cue } from "@/lib/sequences";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "TurfHQ 2.0 Pickleball — Greater Noida West",
  description:
    "Floodlit pickleball courts at TurfHQ 2.0, Ek Murti Chowk, Greater Noida West. Open 6 AM to 11:30 PM. Book a court on WhatsApp.",
};

const PHONE = "+919910280275";
const WHATSAPP =
  "https://wa.me/919910280275?text=Hi%20TurfHQ%202.0%2C%20I%20want%20to%20book%20a%20pickleball%20court";

/* ---------------------------------------------------------------- cue copy */

const NET_CUES: Cue[] = [
  {
    from: 0,
    to: 0.46,
    kicker: "TurfHQ 2.0 · Pickleball · Greater Noida West",
    title: "Are You Ready?",
    sub: "The ball is already off the paddle and coming at your chest. You have about four tenths of a second to decide what kind of player you are.",
  },
  {
    from: 0.52,
    to: 1,
    kicker: "Pulling back",
    title: "Take in the whole court.",
    sub: "Keep scrolling. You're serving next.",
  },
];

const LUNGE_CUES: Cue[] = [
  {
    from: 0,
    to: 0.3,
    kicker: "He's stretching wide",
    align: "left",
    title: "That one is not coming back…",
    sub: "A proper cushioned court with true, consistent bounce and clean white lines. Full run-off on every side, so you can chase the wide one without wearing the fence.",
  },
  {
    from: 0.36,
    to: 0.68,
    kicker: "Reaches it",
    align: "left",
    title: "Somehow, he gets there.",
    sub: "Floodlit end to end. At TurfHQ 2.0 the light does not fall off in the corners, so a 10 PM rally looks exactly like a 10 AM one.",
  },
  {
    from: 0.74,
    to: 1,
    kicker: "Back in the point",
    align: "left",
    title: "And the rally rolls on.",
    sub: "Paddles and balls come with the court. Turn up with shoes and a partner — we have the rest.",
  },
];

const RALLY_CUES: Cue[] = [
  {
    from: 0,
    to: 0.32,
    kicker: "Both at the kitchen line",
    align: "left",
    title: "Now it's a chess match.",
    sub: "Soft hands, patient dinks, everybody waiting for the one ball that sits up. This is the part of pickleball nobody warns you about.",
  },
  {
    from: 0.38,
    to: 0.7,
    kicker: "There it is",
    align: "left",
    title: "He's put it away!",
    sub: "Cafeteria, parking, cold water and WiFi right beside the court, for the arguing that follows every close call.",
  },
  {
    from: 0.76,
    to: 1,
    kicker: "Best of five, obviously",
    align: "left",
    title: "One more game?",
    sub: "There is a reason nobody books a single hour twice. Ask anyone who has walked in here for a quick knock.",
  },
];

const FINALE_CUES: Cue[] = [
  {
    from: 0,
    to: 0.46,
    kicker: "11-10. Match point.",
    title: "Everything on this serve.",
    sub: "Two paddles up, one yellow ball, and a court that has seen this exact moment a hundred times.",
  },
  {
    from: 0.52,
    to: 1,
    kicker: "Clean winner",
    title: "That's game!",
    sub: "Now go book the rematch.",
  },
];

const FACTS = [
  {
    label: "The court",
    value: "Ek Murti Chowk",
    note: "Plot 33, near Cherry County, Greater Noida West, Sector 4 — UP 201308",
  },
  {
    label: "First serve / last serve",
    value: "6 AM — 11:30 PM",
    note: "Open through the week under full floodlights.",
  },
  {
    label: "The booking",
    value: "24/7 on WhatsApp",
    note: "+91 99102 80275. One message and the court is yours.",
  },
];

const STATS = [
  { value: 133, decimals: 0, suffix: "+", label: "Online ratings across booking platforms" },
  { value: 2, decimals: 0, suffix: "", label: "Sports under one roof — cricket and pickleball" },
  { value: 17, decimals: 0, suffix: ".5 hrs", label: "Of court time available every single day" },
  { value: 4, decimals: 0, suffix: "", label: "Players per court, doubles all evening" },
];

/* ------------------------------------------------------------------ page */

export default function Pickleball() {
  return (
    <main className={styles.main}>
      <ScrollProgress />

      <header className={styles.header}>
        <Link href="/" prefetch={false} className={styles.logo}>
          Turf<span>HQ</span> 2.0
        </Link>
        <span className={styles.headerRight}>
          <Link href="/cricket" prefetch={false} className={styles.switchLink}>
            Box Cricket
          </Link>
          <a href={WHATSAPP} className={styles.navCta} target="_blank" rel="noopener noreferrer">
            Book a court
          </a>
        </span>
      </header>

      {/* 1 — HERO: the ball at the net */}
      <div id="top">
        {/* The clip dollies in on the receiver as the page loads, holds on
            that last frame, then rewinds out to the wide court as you scroll. */}
        <FrameSequence
          id="pbhero"
          cues={NET_CUES}
          intro
          introHold
          reverse
          fadeOut
          showLoader
          eager
          leadIn={false}
        >
          <div className={styles.scrollHint} aria-hidden>
            <span>Scroll to rewind</span>
            <span className={styles.scrollLine} />
          </div>
        </FrameSequence>
      </div>

      {/* 2 — BLACK CUT: where and when */}
      <section className={styles.cover}>
        <TileCurtain pattern="bars" color="#000000" stagger={0.82} />
        <div className={styles.body}>
          <div className={styles.shell}>
            <Reveal as="span" className={styles.eyebrow} distance={26}>
              Changeover
            </Reveal>
            <GlideText className={styles.bigHead} text={"Do you know where\nthe court is?"} />
            <Reveal as="p" className={styles.lede} stagger={1.6}>
              It is at <strong>Ek Murti Chowk</strong>, Greater Noida West — Plot 33, right by Cherry
              County. Box cricket on one side, pickleball on the other, floodlights over both until
              half past eleven at night.
            </Reveal>

            <div className={styles.factRow}>
              {FACTS.map((fact, i) => (
                <Reveal
                  key={fact.label}
                  className={styles.fact}
                  stagger={2.2 + i * 0.9}
                  driftX={-24}
                  scale={0}
                >
                  <span className={styles.factLabel}>{fact.label}</span>
                  <span className={styles.factValue}>{fact.value}</span>
                  <span className={styles.factNote}>{fact.note}</span>
                </Reveal>
              ))}
            </div>

            <Reveal as="p" className={styles.kickline} stagger={5}>
              Now stop reading. There is a paddle waiting and the other side has already served.
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3 — THE STRETCH */}
      <ImageStage
        src="/pickle/lunge.webp"
        alt="A player lunging wide for a forehand on the blue court at TurfHQ 2.0"
        cues={LUNGE_CUES}
        playVh={210}
        zoom={[1.02, 1.2]}
        pan={[-3, 0]}
      />

      {/* 4 — BLUE CUT: pricing */}
      <section className={`${styles.cover} ${styles.onBlue}`}>
        <TileCurtain pattern="honeycomb" color="#1d4ed8" />
        <div className={styles.body}>
          <div className={styles.shell}>
            <Reveal as="span" className={styles.eyebrowDark} distance={26}>
              The asking rate
            </Reveal>
            <GlideText className={styles.bigHeadDark} text={"What's an hour\non court worth?"} />
            <Reveal as="p" className={styles.ledeDark} stagger={1.6}>
              Split between four, it costs less than the coffee afterwards. Paddles and balls are
              included in every slot.
            </Reveal>

            <div className={styles.cards}>
              <Reveal className={styles.card} stagger={2.2} distance={64}>
                <span className={styles.cardTag}>Day court</span>
                <p className={styles.cardPrice}>
                  ₹800<span>/hour</span>
                </p>
                <p className={styles.cardWindow}>6 AM — 6 PM</p>
                <ul className={styles.cardList}>
                  <li>Full court, up to 4 players</li>
                  <li>Paddles &amp; balls included</li>
                  <li>Parking &amp; water cooler</li>
                  <li>WiFi and cafeteria access</li>
                </ul>
                <p className={styles.cardFor}>
                  For the morning regulars, the lunch-break doubles and anyone still learning where
                  the kitchen line is.
                </p>
              </Reveal>

              <Reveal className={`${styles.card} ${styles.cardHero}`} stagger={3.1} distance={64}>
                <span className={styles.cardTag}>Night court</span>
                <p className={styles.cardPrice}>
                  ₹1,200<span>/hour</span>
                </p>
                <p className={styles.cardWindow}>6 PM — 11:30 PM</p>
                <ul className={styles.cardList}>
                  <li>Full LED floodlighting</li>
                  <li>Premium paddles</li>
                  <li>Cafeteria &amp; refreshments</li>
                  <li>Peak-hour slot</li>
                </ul>
                <p className={styles.cardFor}>
                  For the after-work league, the grudge rematch and every rally that ends up on
                  somebody&rsquo;s story.
                </p>
                <span className={styles.cardFlag}>Prime time</span>
              </Reveal>

              <Reveal className={styles.card} stagger={4} distance={64}>
                <span className={styles.cardTag}>Round robin</span>
                <p className={styles.cardPrice}>
                  ₹8,000<span>/half day</span>
                </p>
                <p className={styles.cardWindow}>Groups &amp; corporates</p>
                <ul className={styles.cardList}>
                  <li>4 hours of court time</li>
                  <li>Bracket run end to end</li>
                  <li>Catering &amp; refreshments</li>
                  <li>Trophy for the winners</li>
                </ul>
                <p className={styles.cardFor}>
                  Not a court rental. A full afternoon — seeding, brackets, a running scoreboard and
                  a photo nobody minds being in.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — THE KITCHEN */}
      <ImageStage
        src="/pickle/rally.webp"
        alt="Two players trading shots across the net on the green court at TurfHQ 2.0"
        cues={RALLY_CUES}
        playVh={210}
        zoom={[1.18, 1.02]}
        pan={[3, 0]}
      />

      {/* 6 — NAVY CUT: the numbers */}
      <section className={styles.cover}>
        <TileCurtain pattern="blinds" color="#0b1b3d" />
        <div className={styles.body}>
          <div className={styles.shell}>
            <Reveal as="span" className={styles.eyebrow} distance={26}>
              The scoreboard
            </Reveal>
            <GlideText className={styles.bigHead} text={"The numbers\nare in."} />

            <div className={styles.stats}>
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} className={styles.stat} stagger={1.6 + i * 0.7}>
                  <CountUp
                    className={styles.statValue}
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                  <span className={styles.statLabel}>{stat.label}</span>
                </Reveal>
              ))}
            </div>

            <div className={styles.splitRow}>
              <Reveal stagger={1} driftX={-34}>
                <h3 className={styles.subHead}>What&rsquo;s waiting court-side</h3>
                <ul className={styles.checkList}>
                  <li>Cushioned court with true bounce</li>
                  <li>Professional LED floodlighting</li>
                  <li>Paddles and balls with every booking</li>
                  <li>Cafeteria on site</li>
                  <li>Free parking</li>
                  <li>Water cooler &amp; WiFi</li>
                  <li>Box cricket on the same premises</li>
                </ul>
              </Reveal>
              <Reveal stagger={2} driftX={34}>
                <h3 className={styles.subHead}>Why people keep coming back</h3>
                <ul className={styles.checkList}>
                  <li>Easiest racquet sport to start, hardest to put down</li>
                  <li>Doubles means four friends, not eleven</li>
                  <li>A full game fits inside a lunch break</li>
                  <li>Booking takes one WhatsApp message</li>
                </ul>
                <p className={styles.quote}>
                  &ldquo;Came to watch a friend play, borrowed a paddle, stayed three hours. Book the
                  court before the evening slots go.&rdquo;
                  <span className={styles.quoteBy}>Player · Greater Noida West</span>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 7 — MATCH POINT */}
      <ImageStage
        src="/pickle/net.webp"
        alt="Match point at the net on the floodlit pickleball court at TurfHQ 2.0"
        cues={FINALE_CUES}
        playVh={170}
        zoom={[1.04, 1.22]}
        pan={[0, -2]}
      />

      {/* 8 — CLOSE */}
      <section className={`${styles.close} ${styles.cover}`}>
        <div className={styles.shell}>
          <GlideText className={styles.closeHead} text={"The court is\nstill open."} />
          <Reveal as="p" className={styles.lede} stagger={1.6}>
            Message us and we will have the lights on and the net tensioned before you have parked.
          </Reveal>
          <Reveal className={styles.ctaRow} stagger={2.4}>
            <a
              href={WHATSAPP}
              className={styles.ctaPrimary}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book on WhatsApp
            </a>
            <a href={`tel:${PHONE}`} className={styles.ctaGhost}>
              +91 99102 80275
            </a>
          </Reveal>

          <Reveal as="footer" className={styles.footer} stagger={3.2} exit={false}>
            <div>
              <span className={styles.logoFoot}>
                Turf<span>HQ</span> 2.0
              </span>
              <p className={styles.footNote}>Box cricket &amp; pickleball, Greater Noida West.</p>
            </div>
            <div className={styles.footCols}>
              <div>
                <span className={styles.footLabel}>Court</span>
                <p>Plot 33, Ek Murti Chowk</p>
                <p>Greater Noida West, UP 201308</p>
              </div>
              <div>
                <span className={styles.footLabel}>Hours</span>
                <p>Every day</p>
                <p>6:00 AM — 11:30 PM</p>
              </div>
              <div>
                <span className={styles.footLabel}>Contact</span>
                <p>+91 99102 80275</p>
                <p>
                  <Link href="/cricket" prefetch={false}>Play box cricket instead →</Link>
                </p>
              </div>
            </div>
          </Reveal>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} TurfHQ 2.0. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
