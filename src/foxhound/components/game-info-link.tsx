'use client';

import Link from 'next/link';
import type { GameSlug } from '../games';

export const GAME_INFO_EVENT = 'fh:game-info';

/**
 * Links to a game's info panel on the games page. The event covers the case
 * where that page is already open, since Next.js changes the hash silently.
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
    <Link
      href={`/games#${slug}`}
      className={className}
      onClick={() =>
        window.dispatchEvent(new CustomEvent(GAME_INFO_EVENT, { detail: slug }))
      }
    >
      {children}
    </Link>
  );
}
