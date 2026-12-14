import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
// Global styles first, so component styles can override them.
import '@/styles/globals.css';
import AnnouncementBar from '@/components/AnnouncementBar/AnnouncementBar';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import WhatsAppButton from '@/components/WhatsAppButton/WhatsAppButton';
import RevealObserver from '@/components/Reveal/RevealObserver';
import GlassLight from '@/components/motion/GlassLight';
import GlassDefs from '@/components/motion/GlassDefs';
import SeasonalEffects from '@/components/Seasonal/SeasonalEffects';
import JsonLd from '@/components/JsonLd/JsonLd';
import business from '@/data/business';
import { bakeryJsonLd, pageMetadata } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const description =
  'Keiki Corner is a home bakery in Waragoda, Kelaniya, baking since 1996. Customised birthday, anniversary and wedding cakes, bento cakes, cupcakes and brownies, ordered on WhatsApp and picked up from Kelaniya.';

export const metadata = {
  metadataBase: new URL(business.siteUrl),
  applicationName: business.name,
  keywords: [
    'Keiki Corner',
    'cakes Kelaniya',
    'birthday cakes Sri Lanka',
    'custom cakes Colombo',
    'fondant cakes',
    'anniversary cakes',
    'wedding cakes Kelaniya',
    'wedding cake structures',
    'wedding cake pieces',
    'bento cakes',
    'cupcakes',
    'brownie box',
    'home bakery Kelaniya',
  ],
  ...pageMetadata({ description, path: '/' }),
  title: {
    default: `${business.name} | ${business.tagline}`,
    template: `%s | ${business.name}`,
  },
  formatDetection: { telephone: true, email: true },
};

export const viewport = {
  themeColor: '#FFF9F2',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body>
        {/* Marks that JavaScript runs, so scroll reveals can start hidden. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <AnnouncementBar />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <SeasonalEffects />
        <RevealObserver />
        <GlassLight />
        <GlassDefs />
        <JsonLd data={bakeryJsonLd()} />
      </body>
    </html>
  );
}
