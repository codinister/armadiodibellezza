import type { Metadata } from 'next';
import './globals.css';
import Footer from '@/components/footer/Footer';
import Nav from '@/components/nav/Nav';

export const metadata: Metadata = {
  title: 'ARMADIO DI BELLEZZA | Feel beautiful, every day',
  description:
    'Discover beautiful lingerie, intimate essentials, ladies tops and accessories.',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <main>
          <Nav />
          {children}
          <Footer />
        </main>
      </body>
    </html>
  );
}
