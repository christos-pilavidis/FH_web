export type GameSlug = 'crown-of-the-undying' | 'mortal-oath';

export interface Game {
  slug: GameSlug;
  title: string;
  /** Game id used by the Hacksaw demo launcher. */
  gameId: number;
  status: string;
  theme: string;
  keyArt: { src: string; width: number; height: number };
  squareArt: { src: string; width: number; height: number };
  /** Background of the text half of the home page card. */
  cardBackground: string;
  summary: string;
  teaser: string;
  intro: string;
  stats: { label: string; value: string }[];
  features: { title: string; text: string }[];
  details: { label: string; value: string }[];
}

const ART = '/assets/images/foxhound';

// Newest first. This is the one place to edit game facts: the home page, the
// games page, the about page and the footer all read from here.
export const games: Game[] = [
  {
    slug: 'crown-of-the-undying',
    title: 'Crown of the Undying',
    gameId: 2182,
    status: 'Latest release',
    theme: 'Gothic, dark fantasy',
    keyArt: { src: `${ART}/crown-key-art.jpg`, width: 965, height: 1097 },
    squareArt: { src: `${ART}/crown-square.webp`, width: 1000, height: 1000 },
    cardBackground:
      'linear-gradient(115deg, #1C2A52 0%, #11131F 52%, #0E0E13 100%)',
    summary:
      'A 6×5 cluster-pays slot with cascading wins, set in a fallen kingdom ruled by the Usurper. The Mark awakens character abilities, and multipliers stack up to 100x.',
    teaser:
      'A 6×5 cluster-pays slot with cascading wins, set in a fallen kingdom ruled by the Usurper.',
    intro:
      'Set in a fallen kingdom ruled by the Usurper, Crown of the Undying is a 6×5 cluster-pays slot with cascading wins. Every spin marks one position on the grid, and a high-paying symbol landing on The Mark activates its ability. Three FS symbols trigger Reign of the Usurper, 10 free spins with enhanced abilities and a max win of 10,000x the bet.',
    stats: [
      { label: 'RTP', value: '96.26%' },
      { label: 'Volatility', value: 'High' },
      { label: 'Max win', value: '10,000×' },
    ],
    features: [
      {
        title: 'The Mark',
        text: 'A random grid position is marked on every spin. When a high-paying symbol lands on it, including during cascades, that symbol’s ability activates.',
      },
      {
        title: 'Sword',
        text: 'After wins resolve, three swords drop, one of them on The Mark’s reel. Each clears its reel, leaving Wilds and Prize symbols, to open new cluster chances.',
      },
      {
        title: 'Archer',
        text: 'Fires three Wilds to random positions on the grid. They stay in place until they are used in a win.',
      },
      {
        title: 'Sarcophagus',
        text: 'Consumes a symbol and turns it into a hidden-prize Wild, which reveals a value from 10x to 500x when it reaches the bottom of the grid.',
      },
      {
        title: 'Total Multiplier',
        text: 'Each cluster fills one stack, and a cluster on The Mark fills three. Every three stacks award a random 2x to 100x multiplier, and up to three combine into the Total Multiplier.',
      },
      {
        title: 'Reign of the Usurper',
        text: 'Three FS symbols award 10 free spins with enhanced abilities: Archer fires five Wilds, Sarcophagus consumes two positions, Sword clears the whole grid, and multiplier stacks persist.',
      },
    ],
    details: [
      { label: 'Release date', value: '28 July 2026' },
      { label: 'Grid size', value: '6×5' },
      { label: 'Win type', value: 'Cluster pays (5+ symbols)' },
      { label: 'Volatility', value: 'High' },
      { label: 'RTP', value: '96.26% / 94.33%' },
      { label: 'Hit rate', value: '17.21%' },
      { label: 'Max win', value: '10,000× bet' },
      { label: 'Bet levels', value: '€0.10 – €100' },
      {
        label: 'Bonus features',
        value:
          'The Mark, character abilities, Total Multiplier, Reign of the Usurper free spins, FeatureSpins',
      },
    ],
  },
  {
    slug: 'mortal-oath',
    title: 'Mortal Oath',
    gameId: 1844,
    status: 'Out now',
    theme: 'Sengoku Japan, demon hunters',
    keyArt: { src: `${ART}/mortal-oath-key-art.jpg`, width: 973, height: 1087 },
    squareArt: {
      src: `${ART}/mortal-oath-square.webp`,
      width: 1080,
      height: 1080,
    },
    cardBackground:
      'linear-gradient(245deg, #4A1218 0%, #1C0E13 52%, #0E0E13 100%)',
    summary:
      'A 5×3 slot with 9 paylines, set in a demon-haunted Sengoku Japan. Corrupted Hunter wilds carry multipliers up to 100x, and three scatters open the Night of the Hunt bonus.',
    teaser: 'A 5×3 slot with 9 paylines, set in a demon-haunted Sengoku Japan.',
    intro:
      'Set in a demon-haunted version of Japan’s Sengoku period, Mortal Oath is a 5×3 slot with 9 fixed paylines. Corrupted Hunter wilds expand with multipliers from 2x to 100x, and three scatters trigger Night of the Hunt, a hold-and-win bonus with a max win of 10,000x the bet.',
    stats: [
      { label: 'RTP', value: '96.32%' },
      { label: 'Volatility', value: 'High' },
      { label: 'Max win', value: '10,000×' },
    ],
    features: [
      {
        title: 'Corrupted Hunter',
        text: 'A base-game wild that expands to fill its reel when it is part of a win and carries a 2x to 100x multiplier. Fill its three stacks to earn a respin where it stays sticky.',
      },
      {
        title: 'Night of the Hunt',
        text: 'Three scatters trigger a hold-and-win bonus with three lives. Bonus Demons land with multipliers that build the total multiplier, and a full grid adds 500x.',
      },
      {
        title: 'Bonus symbols',
        text: 'Collector gathers every Bonus Demon multiplier, Gun Ability doubles one demon up to three times, and Gates of Hell starts at 5x and doubles as feature symbols land.',
      },
      {
        title: 'Divine Retribution',
        text: 'With the Guardian Statue active, losing all lives doubles every Bonus Demon multiplier, adds them to the total and restores the lives to three.',
      },
    ],
    details: [
      { label: 'Release date', value: 'February 2026' },
      { label: 'Grid size', value: '5×3' },
      { label: 'Win type', value: '9 paylines' },
      { label: 'Volatility', value: 'High' },
      { label: 'RTP', value: '96.32%' },
      { label: 'Hit rate', value: '33.3%' },
      { label: 'Max win', value: '10,000× bet' },
      { label: 'Bet levels', value: '€0.10 – €100' },
      {
        label: 'Bonus features',
        value:
          'Corrupted Hunter wilds, Night of the Hunt bonus, Divine Retribution, FeatureSpins',
      },
    ],
  },
];

export function isGameSlug(value: string): value is GameSlug {
  return games.some((game) => game.slug === value);
}
