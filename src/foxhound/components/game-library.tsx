'use client';

import Image from 'next/image';
import { Fragment, useCallback, useEffect, useState } from 'react';
import {
  games,
  hellFromAbove,
  isGameSlug,
  type Game,
  type GameSlug,
} from '../games';
import { PlayButton, PlayThumb } from './demo-player';
import { GAME_INFO_EVENT } from './game-info-link';
import { GameStats, NextGameCard, StatusTag } from './game-parts';
import { CloseIcon } from './icons';

export function GameLibrary() {
  const [openSlug, setOpenSlug] = useState<GameSlug | null>(null);

  const openInfo = useCallback((slug: string, behavior: ScrollBehavior) => {
    if (!isGameSlug(slug)) return;
    setOpenSlug(slug);
    // wait for the panel to be on the page before scrolling to it
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => {
      document
        .getElementById(slug)
        ?.scrollIntoView({ behavior: calm ? 'instant' : behavior });
    }, 80);
  }, []);

  useEffect(() => {
    // links such as /games#mortal-oath arrive with that game's info open
    openInfo(window.location.hash.slice(1), 'instant');

    const onInfo = (e: Event) =>
      openInfo((e as CustomEvent<string>).detail, 'smooth');
    const onHash = () => openInfo(window.location.hash.slice(1), 'smooth');
    window.addEventListener(GAME_INFO_EVENT, onInfo);
    window.addEventListener('hashchange', onHash);
    return () => {
      window.removeEventListener(GAME_INFO_EVENT, onInfo);
      window.removeEventListener('hashchange', onHash);
    };
  }, [openInfo]);

  const infoButton = (slug: GameSlug) => (
    <button
      type="button"
      className="fh-btn fh-btn--ghost"
      aria-expanded={openSlug === slug}
      aria-controls={slug}
      onClick={() =>
        openSlug === slug ? setOpenSlug(null) : openInfo(slug, 'smooth')
      }
    >
      {openSlug === slug ? 'Hide info' : 'Game info'}
    </button>
  );

  return (
    <div className="fh-posts">
      {games.map((game) => {
        const isOpen = openSlug === game.slug;
        return (
          <Fragment key={game.slug}>
            <article className="fh-post">
              <PlayThumb slug={game.slug} title={game.title}>
                <Image {...game.squareArt} alt={game.title} priority />
              </PlayThumb>
              <div className="fh-post-body">
                <div className="fh-meta">
                  <StatusTag>{game.status}</StatusTag>
                  {game.theme}
                </div>
                <h2 className="fh-post-title">{game.title}</h2>
                <p className="fh-post-text">{game.teaser}</p>
                <GameStats stats={game.stats} />
                <div className="fh-btns">
                  <PlayButton slug={game.slug} />
                  {infoButton(game.slug)}
                </div>
              </div>
            </article>
            {isOpen && (
              <GameInfo game={game} onClose={() => setOpenSlug(null)} />
            )}
          </Fragment>
        );
      })}
      <div className="fh-posts-wide">
        <NextGameCard headingLevel="h2">
          {infoButton(hellFromAbove.slug)}
        </NextGameCard>
      </div>
      {openSlug === hellFromAbove.slug && (
        <GameInfo game={hellFromAbove} onClose={() => setOpenSlug(null)} />
      )}
    </div>
  );
}

function GameInfo({ game, onClose }: { game: Game; onClose: () => void }) {
  return (
    <section
      id={game.slug}
      className="fh-info"
      aria-label={`${game.title} info`}
    >
      <div className="fh-info-head">
        <h2 className="fh-info-title">{game.title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close info"
          className="fh-round"
        >
          <CloseIcon size={18} />
        </button>
      </div>
      {game.intro && <p className="fh-info-intro">{game.intro}</p>}
      <div className="fh-info-grid">
        {game.features.length > 0 && (
          <div>
            <h3 className="fh-info-sub">Features</h3>
            <div className="fh-features">
              {game.features.map(({ title, text }) => (
                <div key={title} className="fh-feature">
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <div>
          <h3 className="fh-info-sub">Game details</h3>
          <table className="fh-details">
            <tbody>
              {game.details.map(({ label, value }) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>
                    {[value].flat().map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fh-info-note">
            RTP and bonus buy availability can vary by casino and region.
          </p>
        </div>
      </div>
    </section>
  );
}
