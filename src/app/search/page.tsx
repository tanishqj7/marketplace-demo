'use client';

import { Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'next/navigation';
import { productsApi } from '@/lib/api/products';
import { ProductCard } from '@/components/product/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/layout/MainLayout';

export default function SearchPage() {
  return (
    <MainLayout>
      <Suspense fallback={<div className="container mx-auto px-4 py-8"><div className="h-96 flex items-center justify-center text-muted-foreground">Loading search...</div></div>}>
        <SearchContent />
      </Suspense>
    </MainLayout>
  );
}

function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const q = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';

  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 10000,
    condition: [] as string[],
    sort: 'newest',
  });

  const [page, setPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryKey: ['search', q, category, filters, page],
    queryFn: () =>
      productsApi.getAll({
        search: q,
        category,
        minPrice: filters.minPrice || undefined,
        maxPrice: filters.maxPrice < 10000 ? filters.maxPrice : undefined,
        condition: filters.condition[0] || undefined,
        sort: filters.sort,
        page,
        limit: 24,
      }),
    enabled: true,
  });

  const products = data?.data?.data || [];
  const pagination = data?.data?.pagination;
  const total = pagination?.total || 0;

  const conditions = ['NEW', 'LIKE_NEW', 'GOOD', 'FAIR', 'POOR'];
  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Best Rated' },
    { value: 'popular', label: 'Most Popular' },
  ];

  const toggleCondition = (condition: string) => {
    setFilters((prev) => ({
      ...prev,
      condition: prev.condition.includes(condition)
        ? prev.condition.filter((c) => c !== condition)
        : [...prev.condition, condition],
    }));
    setPage(1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">
            {q ? `Results for "${q}"` : category ? `${category} Products` : 'All Products'}
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {isLoading ? 'Searching...' : `${total.toLocaleString()} results found`}
          </p>
        </div>
        <Select value={filters.sort} onValueChange={(value) => setFilters((p) => ({ ...p, sort: value }))}>
          <SelectTrigger className="w-52">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-6">
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" />
                Filters
              </h3>
            </div>

            {/* Price Range */}
            <div>
              <h4 className="text-sm font-medium mb-3">Price Range</h4>
              <Slider
                min={0}
                max={10000}
                step={10}
                value={[filters.minPrice, filters.maxPrice]}
                onValueChange={([min, max]) => setFilters((p) => ({ ...p, minPrice: min, maxPrice: max }))}
                className="mb-2"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>${filters.minPrice}</span>
                <span>${filters.maxPrice === 10000 ? '10,000+' : filters.maxPrice}</span>
              </div>
            </div>

            {/* Condition */}
            <div>
              <h4 className="text-sm font-medium mb-3">Condition</h4>
              <div className="space-y-2">
                {conditions.map((cond) => (
                  <div key={cond} className="flex items-center gap-2">
                    <Checkbox
                      id={cond}
                      checked={filters.condition.includes(cond)}
                      onCheckedChange={() => toggleCondition(cond)}
                    />
                    <Label htmlFor={cond} className="text-sm font-normal cursor-pointer">
                      {cond.replace('_', ' ')}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={() => setFilters({ minPrice: 0, maxPrice: 10000, condition: [], sort: 'newest' })}
            >
              <X className="w-4 h-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <Skeleton key={i} className="aspect-[3/4] rounded-xl" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <Search className="w-16 h-16 text-muted-foreground/30 mb-4" />
              <h3 className="text-xl font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground text-sm mb-6">
                Try different search terms or browse categories
              </p>
              <Button onClick={() => router.push('/')}>Browse All Products</Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                {products.map((product: any) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-8">
                  <Button
                    variant="outline"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <span className="text-sm text-muted-foreground px-4">
                    Page {page} of {pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={page === pagination.totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
