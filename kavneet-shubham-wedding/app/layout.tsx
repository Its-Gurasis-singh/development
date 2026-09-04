import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Great_Vibes, Jost } from 'next/font/google';
import './globals.css';
import { couple } from '@/lib/wedding-data';

const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const script = Great_Vibes({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
});

const body = Jost({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-body',
  display: 'swap',
});

const title = `${couple.brideFull} & ${couple.groomFull} — ${couple.weddingDateLabel}`;
const description = `${couple.invitationLine} as we celebrate our wedding on ${couple.weddingDayLabel}. ${couple.hashtag}`;

export const metadata: Metadata = {
  title,
  description,
  applicationName: couple.hashtag,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: { card: 'summary_large_image', title, description },
  icons: {
    icon: [{ url: '/monogram.svg', type: 'image/svg+xml' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#7A1B26',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${script.variable} ${body.variable}`}
    >
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
