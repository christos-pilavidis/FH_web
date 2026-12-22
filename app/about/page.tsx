import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { FoxDigits } from '@/src/foxhound/components/effect-canvases';
import { GameInfoLink } from '@/src/foxhound/components/game-info-link';
import { ArrowIcon } from '@/src/foxhound/components/icons';
import { SiteShell } from '@/src/foxhound/components/site-shell';
import { games } from '@/src/foxhound/games';

export const metadata: Metadata = {
  title: 'About us | Foxhound Games',
  description:
    'What Foxhound Games focuses on: performance, play mechanics, players and design.',
};

const focus = [
  {
    title: 'Peak Performance Play',
    text: 'Every game we develop is optimized for the best performance, ensuring a seamless gaming experience on any device.',
  },
  {
    title: 'Innovative Play Mechanics',
    text: 'We craft unique gameplay mechanics to refresh traditional games, aiming to engage and delight players with each release.',
  },
  {
    title: 'Player-Centric Experiences',
    text: 'We prioritize player engagement and fairness in our games, offering fun, transparency and the chance to win big.',
  },
  {
    title: 'Dynamic Design',
    text: 'Our game designs blend artistry and innovation, creating dynamic gameplay that stands out in the crowded market of online slots.',
  },
];

export default function Page() {
  return (
    <SiteShell>
      <section className="fh-wrap">
        <div className="fh-pagehead">
          <div>
            <h1 className="fh-h1">About us</h1>
            <p className="fh-lead">Slots with a killer instinct.</p>
          </div>
          <FoxDigits />
        </div>
      </section>

      <section className="fh-wrap fh-focus">
        <h2 className="fh-h2 fh-h2--large">What we focus on</h2>
        <div>
          {focus.map(({ title, text }) => (
            <div key={title} className="fh-focus-row">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="fh-wrap fh-end-104">
        <h2 className="fh-h2">Our games</h2>
        <div className="fh-tiles">
          {games.map((game) => (
            <GameInfoLink key={game.slug} slug={game.slug} className="fh-tile">
              <span className="fh-tile-art">
                <Image {...game.keyArt} alt={`${game.title} key art`} />
              </span>
              <span className="fh-tile-label">
                {game.title}
                <ArrowIcon size={22} />
              </span>
            </GameInfoLink>
          ))}
        </div>
      </section>

      <section className="fh-wrap fh-end-120">
        <div className="fh-banner">
          <h2 className="fh-h2 fh-banner-body">Want to make slots with us?</h2>
          <Link href="/careers" className="fh-btn fh-btn--light fh-btn--large">
            See careers
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
