import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { PlayButton, PlayThumb } from '@/src/foxhound/components/demo-player';
import { DigitBackdrop } from '@/src/foxhound/components/effect-canvases';
import { GameInfoLink } from '@/src/foxhound/components/game-info-link';
import {
  GameStats,
  NextGameCard,
  StatusTag,
} from '@/src/foxhound/components/game-parts';
import { HellScene } from '@/src/foxhound/components/hell-scene';
import { ArrowIcon, DownIcon, MailIcon } from '@/src/foxhound/components/icons';
import { SiteShell } from '@/src/foxhound/components/site-shell';
import { games, hellFromAbove } from '@/src/foxhound/games';

export const metadata: Metadata = {
  title: 'Foxhound Games',
  description:
    'Foxhound Games is a slot game studio. Slots with a killer instinct.',
};

export default function Page() {
  return (
    <SiteShell backdrop={<DigitBackdrop />}>
      <section data-fh-stage aria-label="Foxhound Games" className="fh-stage">
        <a href="#hero" className="fh-scroll">
          Scroll
          <DownIcon />
        </a>
      </section>

      <section id="hero" className="fh-wrap fh-hero">
        <div className="fh-hero-row">
          <h1 className="fh-hero-title">
            Slots with a <span className="fh-hi">killer</span> instinct.
          </h1>
          <div className="fh-btns">
            <a href="#games" className="fh-btn fh-btn--accent">
              Explore the games
              <ArrowIcon />
            </a>
            <Link href="/about" className="fh-btn fh-btn--ghost">
              About us
            </Link>
          </div>
        </div>
      </section>

      <HellScene />

      <section id="games" className="fh-wrap fh-home-games">
        <h2 className="fh-h2 fh-h2--large">Our games</h2>
        <div className="fh-rows">
          {games.map((game, i) => (
            <article
              key={game.slug}
              className={`fh-row${i % 2 ? ' fh-row--flip' : ''}`}
            >
              <PlayThumb slug={game.slug} title={game.title}>
                <Image {...game.keyArt} alt={`${game.title} key art`} />
              </PlayThumb>
              <div
                className="fh-row-body"
                style={{ background: game.cardBackground }}
              >
                <div className="fh-meta">
                  <StatusTag>{game.status}</StatusTag>
                  {game.theme}
                </div>
                <h3 className="fh-row-title">{game.title}</h3>
                <p className="fh-row-text">{game.summary}</p>
                <GameStats stats={game.stats} />
                <div className="fh-btns">
                  <PlayButton slug={game.slug} />
                  <GameInfoLink
                    slug={game.slug}
                    className="fh-btn fh-btn--ghost"
                  >
                    Game info
                  </GameInfoLink>
                </div>
              </div>
            </article>
          ))}
          <NextGameCard headingLevel="h3">
            <GameInfoLink
              slug={hellFromAbove.slug}
              className="fh-btn fh-btn--ghost"
            >
              Game info
            </GameInfoLink>
          </NextGameCard>
        </div>
      </section>

      <section id="contact" className="fh-wrap fh-touch">
        <div aria-hidden="true" className="fh-touch-glow" />
        <div className="fh-touch-row">
          <div data-fh-mark aria-hidden="true" className="fh-touch-mark">
            <Image
              src="/assets/images/foxhound/fox-mark.svg"
              alt=""
              width={165}
              height={216}
            />
          </div>
          <div className="fh-touch-body">
            <h2 className="fh-touch-title">
              Get in <span className="fh-hi">touch.</span>
            </h2>
            <p className="fh-touch-text">
              For questions, press and partnerships, send us an email.
            </p>
            <a
              href="mailto:info@foxhoundgames.com"
              className="fh-btn fh-btn--accent fh-btn--large"
            >
              <MailIcon />
              info@foxhoundgames.com
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
