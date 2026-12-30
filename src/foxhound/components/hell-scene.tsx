import { hellFromAbove } from '../games';
import { PlayButton } from './demo-player';
import { Embers } from './effect-canvases';

const ART = '/assets/images/foxhound';

/** Animated teaser for the next game. */
export function HellScene() {
  return (
    <section className="fh-hell" aria-label="Next game: Hell From Above">
      <div className="fh-hell-stage">
        <div className="fh-hell-pan">
          <picture>
            <source
              media="(max-width: 820px)"
              srcSet={`${ART}/hell-scene-mobile.webp`}
            />
            <img
              src={`${ART}/hell-scene.webp`}
              alt="A shark-faced bomber flying over a burning battlefield"
              width={2880}
              height={1440}
            />
          </picture>
        </div>
        <span className="fh-hell-fire" aria-hidden="true" />
        <Embers />
      </div>
      <span className="fh-hell-shade" aria-hidden="true" />
      <div className="fh-hell-stage fh-hell-front">
        <h2 className="fh-hell-logo">
          <picture>
            <img
              src={`${ART}/hell-logo.webp`}
              alt="Hell From Above"
              width={1500}
              height={1168}
            />
          </picture>
        </h2>
        <div className="fh-hell-drop">
          <picture>
            <img
              src={`${ART}/hell-bomb.webp`}
              alt="Falling bomb with Coming soon painted on it"
              width={774}
              height={497}
              className="fh-hell-bomb"
            />
          </picture>
        </div>
      </div>
      <PlayButton slug={hellFromAbove.slug} className="fh-hell-play" />
    </section>
  );
}
