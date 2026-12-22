import { Metadata } from 'next';
import { GameLibrary } from '@/src/foxhound/components/game-library';
import { ComingSoonCard } from '@/src/foxhound/components/game-parts';
import { SiteShell } from '@/src/foxhound/components/site-shell';

export const metadata: Metadata = {
  title: 'Games | Foxhound Games',
  description:
    'Play free demos of Crown of the Undying and Mortal Oath, and see features, RTP and game details.',
};

export default function Page() {
  return (
    <SiteShell>
      <section className="fh-wrap fh-games">
        <h1 className="fh-h1">Games</h1>
        <GameLibrary />
        <ComingSoonCard headingLevel="h2" />
      </section>
    </SiteShell>
  );
}
