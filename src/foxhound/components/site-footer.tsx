import Image from 'next/image';
import Link from 'next/link';
import { games } from '../games';
import { GameInfoLink } from './game-info-link';

export function SiteFooter() {
  return (
    <footer className="fh-footer">
      <div className="fh-wrap">
        <div className="fh-foot">
          <div>
            <Image
              src="/assets/images/foxhound/logo-full.png"
              alt="Foxhound Games"
              width={627}
              height={379}
              className="fh-foot-logo"
            />
          </div>
          <div className="fh-foot-col">
            <span className="fh-foot-title">Games</span>
            {games.map((game) => (
              <GameInfoLink key={game.slug} slug={game.slug}>
                {game.title}
              </GameInfoLink>
            ))}
            <Link href="/games">All games</Link>
          </div>
          <div className="fh-foot-col">
            <span className="fh-foot-title">Studio</span>
            <Link href="/about">About us</Link>
            <Link href="/careers">Careers</Link>
            <Link href="/privacy">Privacy policy</Link>
          </div>
          <div className="fh-foot-col">
            <span className="fh-foot-title">Contact</span>
            <a href="mailto:info@foxhoundgames.com">info@foxhoundgames.com</a>
          </div>
        </div>
        <div className="fh-legal">
          <span className="fh-aware">
            <span className="fh-18">18+</span>
            <a href="https://www.gambleaware.org/">BeGambleAware.org</a>
          </span>
          <span>Please play responsibly.</span>
          <span>© 2026 Foxhound Games Ltd. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
