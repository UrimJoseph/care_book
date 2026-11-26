import { Figtree, Fraunces } from 'next/font/google';
import './globals.css';

const figtree = Figtree({ variable: '--font-figtree', subsets: ['latin'] });
const fraunces = Fraunces({ variable: '--font-fraunces', subsets: ['latin'] });

export const metadata = {
  title: 'CareBook – Find a doctor and book a visit',
  description: 'Search US doctor listings, pick a date and time, and keep your health history in one place.',
};

export const viewport = { themeColor: '#17808a' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${figtree.variable} ${fraunces.variable}`}>
      <body>{children}</body>
    </html>
  );
}
