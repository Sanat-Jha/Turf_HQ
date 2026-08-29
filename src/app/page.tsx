import Link from "next/link";
import type { Metadata } from "next";
import { asset } from "@/lib/asset";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "TurfHQ — Pick your game",
  description:
    "Box cricket or pickleball? Two courts, one HQ in Greater Noida West. Pick your game and book a slot.",
};

const GAMES = [
  {
    href: "/cricket",
    kicker: "Six players. One cage.",
    name: "Box Cricket",
    line: "Floodlights, true bounce and a ball that is not coming back.",
    image: "/frames/hit/044.webp",
    accent: "#a8e832",
  },
  {
    href: "/pickleball",
    kicker: "Four paddles. One net.",
    name: "Pickleball",
    line: "The fastest-growing game in the country, on a court built for it.",
    image: "/pickle/net.webp",
    accent: "#38bdf8",
  },
];

export default function Chooser() {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <span className={styles.logo}>
          Turf<span>HQ</span>
        </span>
        <span className={styles.tag}>Greater Noida West</span>
      </header>

      <div className={styles.intro}>
        <h1 className={styles.title}>
          <span>What are</span>
          <span>you playing?</span>
        </h1>
        <p className={styles.sub}>Two courts. One HQ. Pick a side.</p>
      </div>

      <div className={styles.split}>
        {GAMES.map((game, i) => (
          <Link
            key={game.href}
            href={game.href}
            prefetch={false}
            className={styles.panel}
            style={
              {
                "--accent": game.accent,
                "--delay": `${0.15 + i * 0.12}s`,
              } as React.CSSProperties
            }
          >
            <img className={styles.bg} src={asset(game.image)} alt="" aria-hidden />
            <span className={styles.scrim} aria-hidden />
            <span className={styles.panelBody}>
              <span className={styles.kicker}>{game.kicker}</span>
              <span className={styles.name}>{game.name}</span>
              <span className={styles.line}>{game.line}</span>
              <span className={styles.enter}>
                Enter
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
                  <path
                    d="M4 12h15M13 6l6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </span>
          </Link>
        ))}
      </div>

      <footer className={styles.foot}>
        Plot 33, Ek Murti Chowk, Greater Noida West · 6:00 AM — 11:30 PM
      </footer>
    </main>
  );
}
