'use client';

import { useQuery } from '@tanstack/react-query';
import { auctionsApi } from '@/lib/api/auctions';
import { AuctionTimer } from '@/components/auction/AuctionTimer';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Gavel, Users, Zap, Search, SlidersHorizontal } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { MainLayout } from '@/components/layout/MainLayout';

const CATEGORIES = ['All', 'Electronics', 'Watches', 'Fashion', 'Sneakers', 'Gaming', 'Music', 'Photography'];
const SORT_OPTIONS = [
  { value: 'ending_soon', label: 'Ending Soonest' },
  { value: 'newest', label: 'Newest First' },
  { value: 'most_bids', label: 'Most Bids' },
  { value: 'highest_bid', label: 'Highest Bid' },
];

function AuctionCardSkeleton() {
  return (
    <div className="rounded-2xl overflow-hidden border border-border bg-card">
      <Skeleton className="aspect-[4/3]" />
      <div className="p-4 space-y-3">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-8 w-1/2" />
        <Skeleton className="h-10 w-full rounded-xl" />
      </div>
    </div>
  );
}

export default function AuctionsPage() {
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('ending_soon');
  const [search, setSearch] = useState('');
  const [inputValue, setInputValue] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['auctions', 'all', category, sort],
    queryFn: () => auctionsApi.getAll({ status: 'ACTIVE', sort, category: category || undefined, limit: 50 }),
    refetchInterval: 30000,
  });

  const allAuctions: any[] = data?.data?.data || [];
  const auctions = search
    ? allAuctions.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()))
    : allAuctions;

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setSearch(inputValue);
  }

  return (
    <MainLayout>
      <div className="min-h-screen">
        {/* Page Header */}
        <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 py-14 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-white/85 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
              {isLoading ? '...' : `${allAuctions.length} auctions live right now`}
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white mb-4 tracking-tight">
              Live Auctions
            </h1>
            <p className="text-white/75 text-lg mb-8">
              Bid on rare, exclusive, and collectible items ending soon.
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search auctions..."
                className="w-full pl-12 pr-28 py-4 rounded-2xl bg-white text-gray-900 placeholder:text-gray-400 text-base outline-none focus:ring-4 focus:ring-white/30 shadow-xl"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-5 py-2 rounded-xl transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        </div>

        <div className="container mx-auto px-4 py-10">
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-8">
            {/* Category tabs */}
            <div className="flex gap-2 flex-wrap">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat === 'All' ? '' : cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                    (cat === 'All' && !category) || category === cat
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 shrink-0">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results count */}
          <p className="text-sm text-muted-foreground mb-6">
            {isLoading ? 'Loading...' : `${auctions.length} live auction${auctions.length !== 1 ? 's' : ''}`}
            {search && ` for "${search}"`}
          </p>

          {/* Grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => <AuctionCardSkeleton key={i} />)}
            </div>
          ) : auctions.length === 0 ? (
            <div className="text-center py-24">
              <Gavel className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No auctions found</h3>
              <p className="text-muted-foreground text-sm mb-6">
                {search ? `No results for "${search}"` : 'No live auctions in this category right now.'}
              </p>
              <Button onClick={() => { setSearch(''); setInputValue(''); setCategory(''); }}>
                Clear Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {auctions.map((auction: any, i: number) => {
                const isUrgent =
                  auction.endTime && new Date(auction.endTime).getTime() - Date.now() < 3600000;
                return (
                  <motion.div
                    key={auction.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.35 }}
                  >
                    <div
                      className={`bg-card rounded-2xl overflow-hidden border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group ${
                        isUrgent
                          ? 'border-red-200 hover:border-red-400 hover:shadow-red-100'
                          : 'border-border hover:border-primary/40 hover:shadow-primary/5'
                      }`}
                    >
                      {/* Image */}
                      <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                        {auction.product?.images[0] && (
                          <Image
                            src={auction.product.images[0].url}
                            alt={auction.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                        {/* Live badge */}
                        <div className="absolute top-3 left-3">
                          <span
                            className={`flex items-center gap-1.5 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow ${
                              isUrgent ? 'bg-red-500' : 'bg-indigo-600'
                            }`}
                          >
                            <span
                              className={`w-1.5 h-1.5 rounded-full bg-white ${
                                isUrgent ? 'animate-ping' : 'animate-pulse'
                              }`}
                            />
                            {isUrgent ? 'ENDING SOON' : 'LIVE'}
                          </span>
                        </div>

                        {/* Bid count */}
                        <div className="absolute top-3 right-3">
                          <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                            <Users className="w-3 h-3" />
                            {auction.totalBids}
                          </span>
                        </div>

                        {/* Timer */}
                        <div className="absolute bottom-3 left-3">
                          <AuctionTimer endTime={auction.endTime} compact />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4">
                        <p className="text-[11px] font-bold text-indigo-600 uppercase tracking-wide mb-1.5">
                          {auction.category}
                        </p>
                        <h3 className="font-semibold text-sm line-clamp-2 mb-3 leading-snug min-h-[2.5rem]">
                          {auction.title}
                        </h3>

                        <div className="flex items-end justify-between mb-4">
                          <div>
                            <p className="text-xs text-muted-foreground mb-0.5">Current Bid</p>
                            <p
                              className={`text-2xl font-black ${
                                isUrgent ? 'text-red-600' : 'text-primary'
                              }`}
                            >
                              {formatCurrency(
                                auction.currentBid
                                  ? parseFloat(auction.currentBid)
                                  : parseFloat(auction.startPrice)
                              )}
                            </p>
                          </div>
                          {auction.buyNowPrice && (
                            <div className="text-right text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Zap className="w-3 h-3 text-amber-500" />
                                Buy Now
                              </div>
                              <div className="font-semibold text-foreground">
                                {formatCurrency(parseFloat(auction.buyNowPrice))}
                              </div>
                            </div>
                          )}
                        </div>

                        <Button
                          asChild
                          className={`w-full rounded-xl font-bold gap-2 ${
                            isUrgent ? 'bg-red-500 hover:bg-red-600' : ''
                          }`}
                        >
                          <Link href={`/auctions/${auction.id}`}>
                            <Gavel className="w-4 h-4" />
                            Place Bid
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
