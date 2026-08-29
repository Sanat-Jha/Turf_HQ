import Link from "next/link";
import type { Metadata } from "next";
import CountUp from "@/components/CountUp";
import FrameSequence from "@/components/FrameSequence";
import GlideText from "@/components/GlideText";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import TileCurtain from "@/components/TileCurtain";
import type { Cue } from "@/lib/sequences";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "TurfHQ Box Cricket — Greater Noida West",
  description:
    "Floodlit box cricket at TurfHQ, Ek Murti Chowk, Greater Noida West. Open 6 AM to 11:30 PM. Book a slot on WhatsApp.",
};

const WHATSAPP =
  "https://wa.me/919910280275?text=Hi%20TurfHQ%2C%20I%20want%20to%20book%20a%20box%20cricket%20slot";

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
    to: 0.26,
    kicker: "The striker is set",
    align: "left",
    title: "He's coming down the track…",
    sub: "Professional synthetic cricket turf under his feet. No divots, no bad hops, no excuses. Whatever happens next, the surface is not the reason.",
  },
  {
    from: 0.42,
    to: 0.68,
    kicker: "Crack",
    align: "left",
    title: "That is middled.",
    sub: "True bounce, ball after ball, over after over. The kind of pitch where a good shot is rewarded and a lazy one is punished — exactly how it should be.",
  },
  {
    from: 0.74,
    to: 1,
    kicker: "And it's climbing",
    align: "left",
    title: "That ball is not coming back.",
    sub: "Cricket kit comes with the booking. Bring your team. We'll bring the bats, the pads, the stumps and the lights.",
  },
];

/* The fielder dives across the right of frame, so the copy sits left. */
const MISS_CUES: Cue[] = [
  {
    from: 0,
    to: 0.32,
    kicker: "Deep midwicket is circling",
    align: "left",
    title: "He's under it…",
    sub: "Full flight, under professional LED floodlights. At TurfHQ, 9 PM looks exactly like 9 AM — which is the entire point.",
  },
  {
    from: 0.36,
    to: 0.66,
    kicker: "Oh no",
    align: "left",
    title: "He's put it down!",
    sub: "Somewhere behind him a group chat is already dissecting it in slow motion. Changing rooms, equipment storage, cold refreshments, water and first aid — all right there for the post-mortem.",
  },
  {
    from: 0.7,
    to: 1,
    kicker: "The batsman is grinning",
    align: "left",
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

const FACTS = [
  {
    label: "The ground",
    value: "Ek Murti Chowk",
    note: "Plot 33, near Cherry County, Greater Noida West, Sector 4 — UP 201308",
  },
  {
    label: "First ball / last ball",
    value: "6 AM — 11:30 PM",
    note: "Open through the week under full floodlights.",
  },
  {
    label: "The toss",
    value: "24/7 on WhatsApp",
    note: "+91 99102 80275. One message and the slot is yours.",
  },
];

const STATS = [
  { value: 4.9, decimals: 1, suffix: "", label: "Average rating out of 5" },
  { value: 500, decimals: 0, suffix: "+", label: "Happy players through the gate" },
  { value: 1000, decimals: 0, suffix: "+", label: "Games played under the lights" },
  { value: 95, decimals: 0, suffix: "%", label: "Come back for the rematch" },
];

/* ------------------------------------------------------------------ page */

export default function Home() {
  return (
    <main>
      <ScrollProgress />

      <header className={styles.header}>
        <Link href="/" prefetch={false} className={styles.logo}>
          Turf<span>HQ</span>
        </Link>
        <span className={styles.headerRight}>
          <Link href="/pickleball" prefetch={false} className={styles.switchLink}>
            Pickleball
          </Link>
          <a href={WHATSAPP} className={styles.navCta} target="_blank" rel="noopener noreferrer">
            Book on WhatsApp
          </a>
        </span>
      </header>

      {/* 1 — HERO: the delivery */}
      <div id="top">
        <FrameSequence id="throw" cues={THROW_CUES} intro showLoader eager leadIn={false}>
          <div className={styles.scrollHint} aria-hidden>
            <span>Scroll to play</span>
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
            Innings break
          </Reveal>
          <GlideText
            className={styles.bigHead}
            text={"Do you know where\nthe game is on?"}
          />
          <Reveal as="p" className={styles.lede} stagger={1.6}>
            It is on at <strong>Ek Murti Chowk</strong>, Greater Noida West — Plot 33, right by
            Cherry County. Under the lights, behind the nets, on a strip of professional turf that
            does not care whether it is a Tuesday morning or a Saturday midnight.
          </Reveal>

          <div className={styles.factRow}>
            {FACTS.map((fact, i) => (
              <Reveal key={fact.label} className={styles.fact} stagger={2.2 + i * 0.9} driftX={-24} scale={0}>
                <span className={styles.factLabel}>{fact.label}</span>
                <span className={styles.factValue}>{fact.value}</span>
                <span className={styles.factNote}>{fact.note}</span>
              </Reveal>
            ))}
          </div>

          <Reveal as="p" className={styles.kickline} stagger={5}>
            Now stop reading. There is a batsman waiting and he has picked his shot.
          </Reveal>
        </div>
        </div>
      </section>

      {/* 3 — THE SHOT */}
      <FrameSequence id="hit" cues={HIT_CUES} />

      {/* 4 — LIME CUT: pricing */}
      <section className={`${styles.cover} ${styles.onLime}`}>
        <TileCurtain pattern="honeycomb" color="#a8e832" />
        <div className={styles.body}>
        <div className={styles.shell}>
          <Reveal as="span" className={styles.eyebrowDark} distance={26}>
            The asking rate
          </Reveal>
          <GlideText
            className={styles.bigHeadDark}
            text={"What's it going\nto cost you?"}
          />
          <Reveal as="p" className={styles.ledeDark} stagger={1.6}>
            Less than the round of drinks afterwards. Here is the full scorecard — no hidden extras,
            no surprise deliveries.
          </Reveal>

          <div className={styles.cards}>
            <Reveal className={styles.card} stagger={2.2} distance={64}>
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
            </Reveal>

            <Reveal className={`${styles.card} ${styles.cardHero}`} stagger={3.1} distance={64}>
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
            </Reveal>

            <Reveal className={styles.card} stagger={4} distance={64}>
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
            </Reveal>
          </div>
        </div>
        </div>
      </section>

      {/* 5 — THE DROP */}
      <FrameSequence id="miss" cues={MISS_CUES} />

      {/* 6 — NAVY CUT: the numbers */}
      <section className={styles.cover}>
        <TileCurtain pattern="blinds" color="#0a1235" />
        <div className={styles.body}>
        <div className={styles.shell}>
          <Reveal as="span" className={styles.eyebrow} distance={26}>
            The scoreboard
          </Reveal>
          <GlideText className={styles.bigHead} text={"The numbers\ndon't sledge."} />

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
            </Reveal>
            <Reveal stagger={2} driftX={34}>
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
            </Reveal>
          </div>
        </div>
        </div>
      </section>

      {/* 7 — THE SIX */}
      <FrameSequence id="six" cues={SIX_CUES} />

      {/* 8 — CLOSE */}
      <section className={`${styles.close} ${styles.cover}`}>
        <div className={styles.shell}>
          <GlideText className={styles.closeHead} text={"Your slot is\nstill free."} />
          <Reveal as="p" className={styles.lede} stagger={1.6}>
            For now. Message us and we will have the lights on and the stumps up before you park.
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
            <a href="tel:+919910280275" className={styles.ctaGhost}>
              +91 99102 80275
            </a>
          </Reveal>

          <Reveal as="footer" className={styles.footer} stagger={3.2} exit={false}>
            <div>
              <span className={styles.logoFoot}>
                Turf<span>HQ</span>
              </span>
              <p className={styles.footNote}>Noida&rsquo;s premium box cricket turf.</p>
            </div>
            <div className={styles.footCols}>
              <div>
                <span className={styles.footLabel}>Ground</span>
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
                  <Link href="/pickleball" prefetch={false}>Play pickleball instead →</Link>
                </p>
              </div>
            </div>
          </Reveal>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} TurfHQ Box Cricket. All rights reserved.
          </p>
        </div>
      </section>
    </main>
  );
}
