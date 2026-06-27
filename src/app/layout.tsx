import type { Metadata } from 'next';
import { Playfair_Display, Inter } from 'next/font/google';
import LenisProvider from '@/components/animations/LenisProvider';
import TextReveal from '@/components/animations/TextReveal';
import ImageReveal from '@/components/animations/ImageReveal';
import LocaleScope from '@/components/animations/LocaleScope';
import { I18nProvider } from '@/i18n/I18nProvider';
import './globals.css';

const serif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://bewellfed.example'),
  title: 'be Wellfed — Healthy Meal Delivery',
  description: 'Chef-made healthy meals delivered for any lifestyle.',
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      ar: '/',
      'x-default': '/',
    },
  },
  openGraph: {
    title: 'be Wellfed — Healthy Meal Delivery',
    description: 'Chef-made healthy meals delivered fresh to your door for any lifestyle.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_AR'],
  },
};

// Runs before paint: applies the saved locale's dir/lang so there is no
// flash or layout shift (CLS) when Arabic was previously selected.
const localeBootstrap = {
  __html:
    "(function(){try{var l=localStorage.getItem('locale');if(l==='ar'){document.documentElement.lang='ar';document.documentElement.dir='rtl';}}catch(e){}})();",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={localeBootstrap} />
        <link rel="preload" href="/assets/aligarh-arabic-free-personal-use.semi-bold.otf" as="font" type="font/otf" crossOrigin="anonymous" />
      </head>
      <body>
        <I18nProvider>
          <LocaleScope>
            <LenisProvider>{children}</LenisProvider>
            <TextReveal />
            <ImageReveal />
          </LocaleScope>
        </I18nProvider>
      </body>
    </html>
  );
}
