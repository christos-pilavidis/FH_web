import { TeamSectionProps } from '@/src/sections/team/v1';

export const teamSectionData: TeamSectionProps = {
  sectionHeading: {
    subtitle: '',
    title: '',
  },
  cards: [
    {
      slug: '#',
      image: {
        src: '/assets/images/team/thumbnailmo.png',
        alt: 'Mortal Oath',
      },

      name: 'Mortal Oath',
      about: '',
      gameId: 1844,
      
    },
    {
      slug: '#',
      image: {
        
        src: '/assets/images/team/thumb_cotu.png',
        alt: 'Crown of the Undying',
      },
      name: 'Crown of the Undying',
      about: '',
      
      gameId: 2182,
    },
  ],
};
