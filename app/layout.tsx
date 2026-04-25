import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AIChatAssistant } from '@/components/ai/AIChatAssistant';
import { ClientProviders } from '@/components/ClientProviders';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { PageTransition } from '@/components/PageTransition';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'PriceHunt PK — AI Price Comparison',
  description:
    'Compare prices across Pakistan and global stores with live charts, alerts, maps, and AI shopping help.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    title: 'PriceHunt PK',
    statusBarStyle: 'black-translucent',
  },
};

export const viewport: Viewport = {
  themeColor: '#6C63FF',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} min-h-screen bg-[#0A0A0F] font-sans antialiased`}
        style={{ fontFamily: 'Inter, system-ui, sans-serif' }}
      >
        <ClientProviders>
          <Navbar />
          <main className="pt-[72px]">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </ClientProviders>
        <AIChatAssistant />
      </body>
    </html>
  );
}
