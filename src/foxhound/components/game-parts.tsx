import Image from 'next/image';
import type { Game } from '../games';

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

/** The Hell From Above card, shown on the home page and the games page. */
export function ComingSoonCard({
  headingLevel: Heading,
}: {
  headingLevel: 'h2' | 'h3';
}) {
  return (
    <article className="fh-row fh-row--wide">
      <div className="fh-thumb">
        <Image
          src="/assets/images/foxhound/hell-key-art.webp"
          alt="Hell From Above key art"
          width={840}
          height={500}
        />
      </div>
      <div className="fh-row-body fh-row-body--hell">
        <StatusTag soon>Coming soon</StatusTag>
        <Heading className="fh-row-title">Hell From Above</Heading>
      </div>
    </article>
  );
}
