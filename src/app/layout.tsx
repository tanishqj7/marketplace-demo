import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Providers } from '@/components/layout/Providers';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: {
    default: 'Marketplace — Buy & Sell Anything',
    template: '%s | Marketplace',
  },
  description:
    'The premier multi-vendor marketplace for buying and selling new, used, and collectible items. Shop deals on electronics, fashion, home & garden, and more.',
  keywords: ['marketplace', 'buy', 'sell', 'auction', 'shop', 'deals', 'ecommerce'],
  authors: [{ name: 'Marketplace' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://marketplace.com',
    siteName: 'Marketplace',
    title: 'Marketplace — Buy & Sell Anything',
    description: 'The premier multi-vendor marketplace for buying and selling.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Marketplace' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Marketplace — Buy & Sell Anything',
    description: 'The premier multi-vendor marketplace.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <Providers>
          {children}
          <Toaster position="top-right" richColors closeButton />
        </Providers>
      </body>
    </html>
  );
}
