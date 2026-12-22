'use client';

import type { GameSlug } from '../games';

export const GAME_INFO_EVENT = 'fh:game-info';

/**
 * Links to a game's info panel on the games page. A plain link on purpose: on
 * Netlify, next/link reuses the first prefetched /games#... address for every
 * game, so Mortal Oath opened Crown of the Undying. The event reopens a panel
 * that was closed while its hash was still in the address bar.
 */
export function GameInfoLink({
  slug,
  className,
  children,
}: {
  slug: GameSlug;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={`/games#${slug}`}
      className={className}
      onClick={() =>
        window.dispatchEvent(new CustomEvent(GAME_INFO_EVENT, { detail: slug }))
      }
    >
      {children}
    </a>
  );
}
