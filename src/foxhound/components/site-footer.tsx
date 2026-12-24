import Image from 'next/image';
import Link from 'next/link';
import { games } from '../games';
import { GameInfoLink } from './game-info-link';
import { InstagramIcon, LinkedInIcon, XIcon } from './icons';

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/foxhound_games/',
    Icon: InstagramIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/foxhound-games/',
    Icon: LinkedInIcon,
  },
  { name: 'X', href: 'https://x.com/Foxhound_Games', Icon: XIcon },
];

export function SiteFooter() {
  return (
    <footer className="fh-footer">
      <div className="fh-wrap">
        <div className="fh-foot">
          <div>
            <Image
              src="/assets/images/foxhound/foxhound-logo.svg"
              alt="Foxhound Games"
              width={775}
              height={157}
              className="fh-foot-logo"
            />
            <div className="fh-socials">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Foxhound Games on ${name}`}
                  className="fh-social"
                >
                  <Icon />
                </a>
              ))}
            </div>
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
