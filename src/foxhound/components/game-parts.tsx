import Image from 'next/image';
import { hellFromAbove, type Game } from '../games';
import { PlayButton, PlayThumb } from './demo-player';

export function StatusTag({
  soon = false,
  children,
}: {
  soon?: boolean;
  children: React.ReactNode;
}) {
  return (
    <span className={`fh-status${soon ? ' fh-status--soon' : ''}`}>
      {children}
    </span>
  );
}

export function GameStats({ stats }: { stats: Game['stats'] }) {
  return (
    <dl className="fh-stats">
      {stats.map(({ label, value }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The wide card for the next game, on the home page and the games page. */
export function NextGameCard({
  headingLevel: Heading,
  children,
}: {
  headingLevel: 'h2' | 'h3';
  /** The button beside Play demo. */
  children: React.ReactNode;
}) {
  const game = hellFromAbove;
  return (
    <article className="fh-row fh-row--wide">
      <PlayThumb slug={game.slug} title={game.title}>
        <Image
          {...game.keyArt}
          alt={`${game.title} key art`}
          loading="eager"
        />
      </PlayThumb>
      <div className="fh-row-body" style={{ background: game.cardBackground }}>
        <div className="fh-meta">
          <StatusTag soon>{game.status}</StatusTag>
          {game.theme}
        </div>
        <Heading className="fh-row-title">{game.title}</Heading>
        {game.summary && <p className="fh-row-text">{game.summary}</p>}
        <GameStats stats={game.stats} />
        <div className="fh-btns">
          <PlayButton slug={game.slug} />
          {children}
        </div>
      </div>
    </article>
  );
}
