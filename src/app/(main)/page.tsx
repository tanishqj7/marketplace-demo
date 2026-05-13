import { Metadata } from 'next';
import { HeroSection } from './_components/HeroSection';
import { FeaturedProducts } from './_components/FeaturedProducts';
import { CategoryGrid } from './_components/CategoryGrid';
import { LiveAuctions } from './_components/LiveAuctions';
import { TrustBadges } from './_components/TrustBadges';

export const metadata: Metadata = {
  title: 'Marketplace — Buy & Sell Anything',
  description: 'Shop millions of items from thousands of trusted sellers. Find great deals on new and used items.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustBadges />
      <CategoryGrid />
      <FeaturedProducts />
      <LiveAuctions />
    </>
  );
}
