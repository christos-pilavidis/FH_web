'use client';

import { TeamCard } from 'src/components/cards/team/v1';
import { AgeGateModal } from '@/src/components/modals/age-gate';
import { Container } from '@/src/components/container';
import { teamSectionData } from '@/data/team-section/v1';
import { cn } from '@/src/utils/shadcn';
import { useState } from 'react';

export function TeamSection() {
  const { cards } = teamSectionData;
  const [activeGameId, setActiveGameId] = useState<number | null>(null);

  return (
    <section className="section-padding-primary overflow-hidden">
      <Container>
        {cards && cards.length > 0 && (
<div className="grid justify-items-center gap-30px grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {cards.map((card, index) => (
<div key={index} className="relative w-[75%] md:w-full">                <TeamCard
                  {...card}
                  contentWrapperClassName={cn('dark:bg-accent-700')}
                  onPlayDemo={() => setActiveGameId(card.gameId ?? 0)}
                />
              </div>
            ))}
          </div>
        )}
      </Container>

      <AgeGateModal
        gameId={activeGameId}
        onClose={() => setActiveGameId(null)}
      />
    </section>
  );
}