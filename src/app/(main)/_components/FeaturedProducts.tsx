'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { productsApi } from '@/lib/api/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowRight, Flame } from 'lucide-react';

function ProductSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border bg-card space-y-0">
      <Skeleton className="aspect-square w-full" />
      <div className="p-4 space-y-2.5">
        <Skeleton className="h-3 w-1/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-6 w-1/3 mt-2" />
      </div>
    </div>
  );
}

export function FeaturedProducts() {
  const { data, isLoading } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => productsApi.getFeatured(),
  });

  const products = data?.data?.data || [];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950/50 flex items-center justify-center">
                <Flame className="w-4 h-4 text-orange-500" />
              </div>
              <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">Hot Deals</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">Featured Products</h2>
            <p className="text-muted-foreground text-sm mt-1.5">Hand-picked deals just for you</p>
          </div>
          <Link
            href="/search"
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {isLoading
            ? Array.from({ length: 10 }).map((_, i) => <ProductSkeleton key={i} />)
            : products.slice(0, 10).map((product: any) => (
                <ProductCard key={product.id} product={product} />
              ))}
        </div>

        {!isLoading && products.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No featured products yet</p>
            <Link
              href="/search"
              className="mt-4 inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              Browse all products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
