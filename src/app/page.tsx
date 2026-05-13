import { Metadata } from 'next';
import { HeroSection } from './(main)/_components/HeroSection';
import { FeaturedProducts } from './(main)/_components/FeaturedProducts';
import { CategoryGrid } from './(main)/_components/CategoryGrid';
import { LiveAuctions } from './(main)/_components/LiveAuctions';
import { TrustBadges } from './(main)/_components/TrustBadges';
import { Header } from '@/components/layout/header/Header';
import { Footer } from '@/components/layout/footer/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';

export const metadata: Metadata = {
  title: 'Marketplace — Buy & Sell Anything',
};

export default function RootPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <TrustBadges />
        <CategoryGrid />
        <FeaturedProducts />
        <LiveAuctions />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}
