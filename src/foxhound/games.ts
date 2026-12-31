export type GameSlug =
  | 'crown-of-the-undying'
  | 'mortal-oath'
  | 'hell-from-above';

export interface Game {
  slug: GameSlug;
  title: string;
  /** Game id used by the Hacksaw demo launcher. */
  gameId: number;
  /** True while the demo is only on Hacksaw's staging server. */
  staging?: boolean;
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
      { label: 'Volatility', value: 'Very high' },
      { label: 'Max win', value: '10,000×' },
    ],
    features: [
      {
        title: 'The Mark',
        text: 'At the start of each spin, The Mark appears on a random position on the grid. When a character symbol lands on The Mark, it activates its ability.',
      },
      {
        title: 'Archer',
        text: 'Activating the Archer ability shoots 3 Wild symbols onto random positions on the grid, which remain until they are part of a winning cluster or the round ends. In Reign of the Usurper, the Archer shoots 5 Wild symbols instead of 3.',
      },
      {
        title: 'Sarcophagus',
        text: 'Activating the Sarcophagus ability transforms a random symbol into a Sarcophagus Prize symbol. It acts as a Wild, remains on the grid after wins and awards a hidden prize of 10x to 500x the bet when it reaches the bottom of the grid. In Reign of the Usurper, the ability transforms 2 vertically adjacent symbols into a single Sarcophagus Prize symbol.',
      },
      {
        title: 'Sword',
        text: 'Activating the Sword ability drops 3 swords onto the grid after all wins are processed, with one always landing on the reel containing The Mark. Each sword clears its reel except Wild and Sarcophagus Prize symbols. In Reign of the Usurper, swords drop onto all reels.',
      },
      {
        title: 'Total Multiplier',
        text: 'Each winning cluster fills 1 multiplier stack. If The Mark is part of a winning cluster, 3 stacks are filled instead. After all wins are processed, the multiplier wheel awards a random multiplier from 2x to 100x for every 3 filled stacks, adding it to the Total Multiplier.',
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
      { label: 'Volatility', value: 'Very high' },
      { label: 'RTP', value: '96.26% / 94.33%' },
      { label: 'Hit rate', value: '17.21%' },
      { label: 'Max win', value: '10,000× bet' },
      { label: 'Bet levels', value: '€0.10 – €100' },
      {
        label: 'Bonus buy options',
        value: [
          'BonusHunt FeatureSpins',
          'Hallowed Death FeatureSpins',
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
      { label: 'Volatility', value: 'Very high' },
      { label: 'Max win', value: '10,000×' },
    ],
    features: [
      {
        title: 'Corrupted Hunter',
        text: 'The Corrupted Hunter acts as a Wild in the base game, expanding to cover its entire reel if the expansion contributes to a win and revealing a random multiplier from 2x to 100x. Each winning line involving the Corrupted Hunter fills 1 stack. Filling all 3 stacks triggers a respin.',
      },
      {
        title: 'Night of the Hunt',
        text: 'Land 3 Bonus Scatter symbols to activate Night of the Hunt. The bonus starts with 3 lives that reset each time a bonus feature symbol lands. Bonus Demons land with multipliers and remain sticky, contributing to the Total Multiplier. Filling the grid with Bonus Demons adds an additional 500x multiplier.',
      },
      {
        title: 'Collector',
        text: 'The Collector combines all Bonus Demon multipliers on the grid into its own multiplier without removing their original values. It then acts as a Bonus Demon and remains sticky.',
      },
      {
        title: 'Gun Ability',
        text: 'The Gun Ability targets a Bonus Demon symbol and fires up to 3 shots, doubling its multiplier with each shot.',
      },
      {
        title: 'Gates of Hell',
        text: 'The Gates of Hell symbol lands with a 5x multiplier that doubles each time a bonus feature symbol lands. Once a life is consumed, its multiplier is added to the Total Multiplier and the symbol is removed on the next spin.',
      },
      {
        title: 'Divine Retribution',
        text: 'Filling all 4 stacks of the Guardian Statue activates Divine Retribution. When all 3 lives are consumed, all Bonus Demon multipliers are doubled and added to the Total Multiplier. The grid is cleared and all 3 lives are restored.',
      },
    ],
    details: [
      { label: 'Release date', value: 'February 2026' },
      { label: 'Grid size', value: '5×3' },
      { label: 'Win type', value: '9 paylines' },
      { label: 'Volatility', value: 'Very high' },
      { label: 'RTP', value: '96.32% / 94.38%' },
      { label: 'Hit rate', value: '33.3%' },
      { label: 'Max win', value: '10,000× bet' },
      { label: 'Bet levels', value: '€0.10 – €100' },
      {
        label: 'Bonus buy options',
        value: [
          'BonusHunt FeatureSpins',
          'Corrupted Hunter FeatureSpins',
          'Night of the Hunt',
        ],
      },
    ],
  },
];

// The next game. It is shown on its own wide card, above the released games.
export const hellFromAbove: Game = {
  slug: 'hell-from-above',
  title: 'Hell From Above',
  gameId: 2918,
  // remove this line when Hacksaw puts the game on the live server
  staging: true,
  status: 'Coming soon',
  theme: '22 February 2027',
  keyArt: { src: `${ART}/hell-key-art.webp`, width: 840, height: 500 },
  squareArt: { src: `${ART}/hell-key-art.webp`, width: 840, height: 500 },
  cardBackground:
    'linear-gradient(115deg, #4A220C 0%, #1C120D 52%, #0E0E13 100%)',
  summary:
    'A 5×5 slot with 19 paylines, featuring devastating airstrikes and aerial battles above the burning ruins of war.',
  teaser:
    'A 5×5 slot with 19 paylines, featuring devastating airstrikes and aerial battles above the burning ruins of war.',
  intro:
    'Caught deep in enemy territory, a battle-scarred bomber faces menacing aircraft closing in from all sides.\nHell From Above is a 5×5 slot with 19 paylines. Airstrike Wilds expand upwards, doubling their multipliers for every Target symbol covered. Three FS symbols trigger Hot Lead Express, where destroying enemy aircraft awards multipliers and restores lives. A max win of 10,000x the bet is available in all game modes.',
  stats: [
    { label: 'RTP', value: '96.37% / 94.28%' },
    { label: 'Volatility', value: 'High' },
    { label: 'Max win', value: '10,000×' },
  ],
  features: [
    {
      title: 'Airstrike',
      text: 'The Airstrike symbol acts as a Wild and marks up to 4 symbol types as Targets. If it can form a win, it expands upwards with a random multiplier from 2x to 20x, which doubles for each Target symbol covered.',
    },
    {
      title: 'Hot Lead Express',
      text: 'Land 3 FS scatters to start the bonus game with 3 lives and 1 shield. Each round, 3 enemy aircraft appear with multipliers from 15x to 200x. Destroying an aircraft adds its multiplier to the Total Multiplier and restores 1 life. Surviving aircraft attack, and the bonus continues until all lives and shields are lost.',
    },
    {
      title: 'Attack',
      text: 'The Attack symbol targets the enemy aircraft at its reel position. It can land with a multiplier from 2x to 250x, which multiplies the multiplier of the aircraft it destroys.',
    },
    {
      title: 'Shield',
      text: 'Each Shield symbol adds 1 shield, up to a maximum of 3. Each shield absorbs 1 damage before a life is lost.',
    },
    {
      title: 'Wingman',
      text: 'The Wingman symbol destroys all remaining enemy aircraft and collects their multipliers. It can land with a multiplier from 2x to 250x, and any Attack multipliers are added to it.',
    },
    {
      title: 'Bombs Away',
      text: 'Each destroyed aircraft fills 1 stack. When 4 stacks are filled, up to 3 bombs drop on ground targets with multipliers from 5x to 250x. Each hit adds its multiplier to the Total Multiplier, and any remaining aircraft retreat without attacking.',
    },
  ],
  details: [
    { label: 'Release date', value: '22 February 2027' },
    { label: 'Grid size', value: '5×5' },
    { label: 'Win type', value: '19 paylines' },
    { label: 'Volatility', value: 'High' },
    { label: 'RTP', value: '96.37% / 94.28%' },
    { label: 'Hit rate', value: '26.13%' },
    { label: 'Max win', value: '10,000× bet' },
    { label: 'Bet levels', value: '€0.10 – €100' },
    {
      label: 'Bonus buy options',
      value: [
        'BonusHunt FeatureSpins',
        'Airstrike FeatureSpins',
        'Hot Lead Express',
      ],
    },
  ],
};

export function isGameSlug(value: string): value is GameSlug {
  return [...games, hellFromAbove].some((game) => game.slug === value);
}
