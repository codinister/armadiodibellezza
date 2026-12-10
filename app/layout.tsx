import type { Metadata } from 'next';
import './globals.css';
import Footer from '@/components/footer/Footer';
import Nav from '@/components/nav/Nav';
import QueriesProvider from '@/state/query/QueriesProvider';
import StoreProvider from '@/state/redux/StoreProvider';

export const metadata: Metadata = {
  title: 'ARMADIO DI BELLEZZA | Feel beautiful, every day',
  description:
    'Discover beautiful lingerie, intimate essentials, ladies tops and accessories.',


    
  metadataBase: new URL('https://armadiodibellezza.com'), // 🔥 IMPORTANT

  openGraph: {
    title: 'Armadio Dibellezza',
    description: `Discover beautiful lingerie, intimate essentials, ladies tops and accessories.`,
    url: 'https://armadiodibellezza.com',
    siteName: 'armadiodibellezza',
    images: [
      {
        url: '/preview.jpg', // will resolve with metadataBase
        width: 1200,
        height: 630,
        alt: 'Armadio Dibellezza African fashion',
      },
    ],
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Armadio Dibellezza',
    description: `Discover beautiful lingerie, intimate essentials, ladies tops and accessories.`,
    images: ['/preview.jpg'],
  },


};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <QueriesProvider>
          <StoreProvider>
          <main>
            <Nav />
            {children}
            <Footer />
          </main>
          </StoreProvider>
        </QueriesProvider>
      </body>
    </html>
  );
}
