import {
  Inter,
  JetBrains_Mono,
  Rajdhani,
  Rubik,
  Unbounded,
} from 'next/font/google';

// We also have setup the tailwind font config accordingly.
// We have to pass the font.variable and the tailwind font variable
// in the body classname.
export const primary = Rubik({
  subsets: ['latin'],
  variable: '--font-primary',
});

export const secondary = Rajdhani({
  subsets: ['latin'],
  variable: '--font-secondary',
  weight: ['300', '400', '500', '600', '700'],
});

// Fonts for the Foxhound design (src/foxhound).
export const fhDisplay = Unbounded({
  subsets: ['latin'],
  variable: '--font-fh-display',
});

export const fhSans = Inter({
  subsets: ['latin'],
  variable: '--font-fh-sans',
});

export const fhMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-fh-mono',
  weight: ['400', '500'],
});
