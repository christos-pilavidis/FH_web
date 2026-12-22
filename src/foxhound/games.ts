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
  /** A list is shown with one item per line. */
  details: { label: string; value: string | string[] }[];
}

const ART = '/assets/images/foxhound';

// Newest first. This is the one place to edit game facts: the home page, the
// games page, the about page and the footer all read from here.
export const games: Game[] = [
  {
    slug: 'crown-of-the-undying',
    title: 'Crown of the Undying',
    gameId: 2182,
    status: 'Out now',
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
      { label: 'RTP', value: '96.26% / 94.33%' },
      { label: 'Volatility', value: 'High' },
      { label: 'Max win', value: '10,000×' },
    ],
    features: [
      {
        title: 'The Mark',
        text: 'At the start of each spin, The Mark appears on one random grid position. When a high-paying symbol lands on it, that symbol’s feature is activated.',
      },
      {
        title: 'Archer',
        text: 'When the Archer lands on The Mark, it shoots 3 Wild symbols onto random positions. They remain until they are part of a winning cluster or the round ends.',
      },
      {
        title: 'Sarcophagus',
        text: 'When the Priestess lands on The Mark, a random symbol becomes a Sarcophagus that acts as a Wild. At the bottom of the grid, it reveals a prize of 10x to 500x the bet.',
      },
      {
        title: 'Sword',
        text: 'When the Knight lands on The Mark, 3 swords drop after all wins are processed. Each one clears its reel, except Wilds and Sarcophagus symbols, so new symbols can cascade.',
      },
      {
        title: 'Total Multiplier',
        text: 'Each winning cluster fills 1 stack, or 3 stacks if it includes The Mark. For every 3 filled stacks, a random multiplier of 2x to 100x is added.',
      },
      {
        title: 'Reign of the Usurper',
        text: 'Land 3 FS scatters to trigger 10 free spins. The Total Multiplier does not reset between spins, and the Archer, Sarcophagus and Sword features are enhanced.',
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
        label: 'Bonus buy options',
        value: [
          'BonusHunt FeatureSpins™',
          'Hallowed Death FeatureSpins™',
          'Reign of the Usurper',
        ],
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
      { label: 'RTP', value: '96.32% / 94.38%' },
      { label: 'Volatility', value: 'High' },
      { label: 'Max win', value: '10,000×' },
    ],
    features: [
      {
        title: 'Corrupted Hunter',
        text: 'A base game Wild that expands to cover its reel when part of a win, with a multiplier of 2x to 100x. Filling its 3 stacks triggers a respin where it stays sticky.',
      },
      {
        title: 'Night of the Hunt',
        text: 'Land 3 bonus scatters to trigger the bonus game with 3 lives. Every bonus symbol that lands resets the lives, and a full grid of Bonus Demons adds 500x.',
      },
      {
        title: 'Bonus symbols',
        text: 'The Collector collects all Bonus Demon multipliers on the grid. The Gun doubles one demon’s multiplier up to 3 times. Gates of Hell starts at 5x and doubles with each bonus symbol.',
      },
      {
        title: 'Divine Retribution',
        text: 'If the Guardian Statue is active when all lives are lost, all Bonus Demon multipliers are doubled and added to the total, and the lives refill to 3.',
      },
    ],
    details: [
      { label: 'Release date', value: 'February 2026' },
      { label: 'Grid size', value: '5×3' },
      { label: 'Win type', value: '9 paylines' },
      { label: 'Volatility', value: 'High' },
      { label: 'RTP', value: '96.32% / 94.38%' },
      { label: 'Hit rate', value: '33.3%' },
      { label: 'Max win', value: '10,000× bet' },
      { label: 'Bet levels', value: '€0.10 – €100' },
      {
        label: 'Bonus buy options',
        value: [
          'BonusHunt FeatureSpins™',
          'Corrupted Hunter FeatureSpins™',
          'Night of the Hunt',
        ],
      },
    ],
  },
];

export function isGameSlug(value: string): value is GameSlug {
  return games.some((game) => game.slug === value);
}
