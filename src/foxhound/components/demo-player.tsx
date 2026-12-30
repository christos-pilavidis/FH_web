'use client';

import * as Dialog from '@radix-ui/react-dialog';
import Image from 'next/image';
import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';
import { games, hellFromAbove, type Game, type GameSlug } from '../games';
import { CloseIcon, ExpandIcon, PlayArtIcon, PlayIcon } from './icons';

const AGE_KEY = 'ageConfirmed';

function demoUrl({ gameId, staging }: Game, isMobile: boolean): string {
  const channel = isMobile ? 'mobile' : 'desktop';
  const [server, partner] = staging
    ? ['static-stg', 'stg']
    : ['static-live', 'bigwinboard'];
  return `https://${server}.hacksawgaming.com/launcher/static-launcher.html?gameid=${gameId}&channel=${channel}&language=en&partner=${partner}&mode=demo&token=123`;
}

const DemoContext = createContext<(slug: GameSlug) => void>(() => {});

/** Holds the age check and the demo window. Wrap a page in it once. */
export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [game, setGame] = useState<Game | null>(null);
  const [isAdult, setIsAdult] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const playerRef = useRef<HTMLDivElement>(null);

  const play = useCallback((slug: GameSlug) => {
    try {
      // confirmed once per visit, not once per game
      if (sessionStorage.getItem(AGE_KEY) === 'true') setIsAdult(true);
    } catch {
      // storage is blocked: ask again
    }
    setIsMobile(window.innerWidth <= 768);
    setExpanded(false);
    setGame(
      [...games, hellFromAbove].find((g) => g.slug === slug) ?? null
    );
  }, []);

  const confirmAge = () => {
    try {
      sessionStorage.setItem(AGE_KEY, 'true');
    } catch {
      // storage is blocked: remembered until the page is reloaded
    }
    setIsAdult(true);
  };

  const toggleFullscreen = () => {
    const player = playerRef.current;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (player?.requestFullscreen) {
      player.requestFullscreen().catch(() => setExpanded(true));
    } else {
      setExpanded(!expanded);
    }
  };

  return (
    <DemoContext.Provider value={play}>
      {children}
      <Dialog.Root
        open={game !== null}
        onOpenChange={(open) => {
          if (!open) setGame(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fh-scrim" />
          <Dialog.Content
            className="fh-layer fh-dialog"
            aria-describedby={undefined}
          >
            {game && !isAdult && (
              <div className="fh-age">
                <span aria-hidden="true" className="fh-age-badge">
                  18+
                </span>
                <Dialog.Title className="fh-age-title">
                  Are you 18 or older?
                </Dialog.Title>
                <p className="fh-age-text">
                  Our demos are for adults only. They are free to play and use
                  no real money.
                </p>
                <div className="fh-btns">
                  <button
                    type="button"
                    onClick={confirmAge}
                    className="fh-btn fh-btn--accent"
                  >
                    Yes, I am 18+
                  </button>
                  <Dialog.Close className="fh-btn fh-btn--ghost">
                    No
                  </Dialog.Close>
                </div>
              </div>
            )}
            {game && isAdult && (
              <div
                ref={playerRef}
                className={`fh-player${expanded ? ' fh-player--expanded' : ''}`}
              >
                <div className="fh-player-bar">
                  <div className="fh-player-name">
                    <Image
                      src="/assets/images/foxhound/fox-mark.svg"
                      alt=""
                      width={165}
                      height={216}
                    />
                    <Dialog.Title className="fh-player-title">
                      {game.title}
                    </Dialog.Title>
                    <span className="fh-player-tag">Demo</span>
                  </div>
                  <div className="fh-player-tools">
                    <button
                      type="button"
                      onClick={toggleFullscreen}
                      aria-label="Fullscreen"
                      className="fh-round"
                    >
                      <ExpandIcon />
                    </button>
                    <Dialog.Close aria-label="Close demo" className="fh-round">
                      <CloseIcon />
                    </Dialog.Close>
                  </div>
                </div>
                <div className="fh-player-box">
                  <iframe
                    src={demoUrl(game, isMobile)}
                    title={`${game.title} demo`}
                    allow="autoplay; fullscreen"
                  />
                </div>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </DemoContext.Provider>
  );
}

export function PlayButton({
  slug,
  className = 'fh-btn--light',
}: {
  slug: GameSlug;
  className?: string;
}) {
  const play = useContext(DemoContext);
  return (
    <button
      type="button"
      onClick={() => play(slug)}
      className={`fh-btn ${className}`}
    >
      <PlayIcon />
      Play demo
    </button>
  );
}

/** Game art that starts the demo when clicked. */
export function PlayThumb({
  slug,
  title,
  children,
}: {
  slug: GameSlug;
  title: string;
  children: React.ReactNode;
}) {
  const play = useContext(DemoContext);
  return (
    <button
      type="button"
      onClick={() => play(slug)}
      aria-label={`Play ${title} demo`}
      className="fh-thumb"
    >
      {children}
      <span className="fh-play">
        <span className="fh-play-icon">
          <PlayArtIcon />
        </span>
      </span>
    </button>
  );
}
