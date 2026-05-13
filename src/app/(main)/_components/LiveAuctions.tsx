'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { auctionsApi } from '@/lib/api/auctions';
import { AuctionTimer } from '@/components/auction/AuctionTimer';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Gavel, ArrowRight, Users, Zap } from 'lucide-react';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';

export function LiveAuctions() {
  const { data, isLoading } = useQuery({
    queryKey: ['auctions', 'live'],
    queryFn: () => auctionsApi.getAll({ status: 'ACTIVE', limit: 6, sort: 'ending_soon' }),
    refetchInterval: 30000,
  });

  const auctions = data?.data?.data || [];

  if (!isLoading && auctions.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900/30 dark:to-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-1.5 bg-red-50 dark:bg-red-950/50 border border-red-100 dark:border-red-900 rounded-full px-3 py-1">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-xs font-bold text-red-500 uppercase tracking-wider">Live Now</span>
              </div>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
              <Gavel className="w-7 h-7 text-primary" />
              Live Auctions
            </h2>
            <p className="text-muted-foreground text-sm mt-1.5">Bid now before time runs out</p>
          </div>
          <Link
            href="/auctions"
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            All auctions <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden border border-border bg-card">
                  <Skeleton className="aspect-[4/3]" />
                  <div className="p-4 space-y-3">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-10 w-full rounded-xl" />
                  </div>
                </div>
              ))
            : auctions.map((auction: any, i: number) => (
                <motion.div
                  key={auction.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div className="bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 group">
                    {/* Image */}
                    <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                      {auction.product?.images[0] && (
                        <Image
                          src={auction.product.images[0].url}
                          alt={auction.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                      <div className="absolute top-3 left-3">
                        <span className="flex items-center gap-1.5 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          LIVE
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">
                          <Users className="w-3 h-3" />
                          {auction.totalBids} bids
                        </span>
                      </div>

                      {/* Timer pinned to image bottom */}
                      <div className="absolute bottom-3 left-3">
                        <AuctionTimer endTime={auction.endTime} compact />
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-semibold text-sm line-clamp-2 mb-3 leading-snug">
                        {auction.title}
                      </h3>

                      <div className="flex items-end justify-between mb-4">
                        <div>
                          <p className="text-xs text-muted-foreground mb-0.5">Current Bid</p>
                          <p className="text-2xl font-black text-primary">
                            {formatCurrency(
                              auction.currentBid
                                ? parseFloat(auction.currentBid)
                                : parseFloat(auction.startPrice)
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted rounded-full px-2.5 py-1">
                          <Zap className="w-3 h-3 text-yellow-500" />
                          Ending soon
                        </div>
                      </div>

                      <Button asChild className="w-full rounded-xl font-bold gap-2">
                        <Link href={`/auctions/${auction.id}`}>
                          <Gavel className="w-4 h-4" />
                          Place Bid
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}
