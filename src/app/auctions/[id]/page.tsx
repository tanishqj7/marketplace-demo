'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { auctionsApi } from '@/lib/api/auctions';
import { AuctionTimer } from '@/components/auction/AuctionTimer';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gavel, Users, Shield, ChevronRight, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { useAuthStore } from '@/stores/authStore';
import { io, Socket } from 'socket.io-client';
import Image from 'next/image';
import Link from 'next/link';
import { MainLayout } from '@/components/layout/MainLayout';

export default function AuctionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, accessToken } = useAuthStore();
  const [bidAmount, setBidAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentBid, setCurrentBid] = useState<number | null>(null);
  const [totalBids, setTotalBids] = useState(0);
  const [recentBids, setRecentBids] = useState<any[]>([]);
  const [socket, setSocket] = useState<Socket | null>(null);
  const [endTime, setEndTime] = useState<string>('');

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['auction', params.id],
    queryFn: () => auctionsApi.getById(params.id as string),
  });

  const auction = data?.data?.data;

  useEffect(() => {
    if (auction) {
      setCurrentBid(auction.currentBid ? parseFloat(auction.currentBid) : parseFloat(auction.startPrice));
      setTotalBids(auction.totalBids);
      setRecentBids(auction.bids || []);
      setEndTime(auction.endTime);
      const minNext = parseFloat(auction.startPrice) + parseFloat(auction.bidIncrement);
      setBidAmount(
        auction.currentBid
          ? (parseFloat(auction.currentBid) + parseFloat(auction.bidIncrement)).toFixed(2)
          : minNext.toFixed(2)
      );
    }
  }, [auction]);

  // Socket.IO connection for real-time bidding
  useEffect(() => {
    if (!params.id) return;

    const socketInstance = io(process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') || 'http://localhost:5000', {
      auth: { token: accessToken },
    });

    socketInstance.emit('auction:join', params.id);

    socketInstance.on('bid:new', (data) => {
      setCurrentBid(data.currentBid);
      setTotalBids(data.totalBids);
      setEndTime(data.endTime);
      setRecentBids((prev) => [data.bid, ...prev.slice(0, 19)]);
      if (data.bid.bidder?.id !== user?.id) {
        toast.info(`New bid: ${formatCurrency(data.currentBid)} by ${data.bid.bidder?.firstName}`);
      }
    });

    socketInstance.on('auction:ended', (data) => {
      toast.success(data.winner ? 'Auction ended! Check if you won.' : 'Auction ended.');
      refetch();
    });

    setSocket(socketInstance);
    return () => { socketInstance.emit('auction:leave', params.id); socketInstance.disconnect(); };
  }, [params.id, accessToken]);

  const handlePlaceBid = async () => {
    if (!user) { router.push('/login'); return; }

    const amount = parseFloat(bidAmount);
    if (isNaN(amount)) { toast.error('Enter a valid amount'); return; }

    const minBid = currentBid
      ? currentBid + parseFloat(auction?.bidIncrement || '1')
      : parseFloat(auction?.startPrice || '0');

    if (amount < minBid) {
      toast.error(`Minimum bid is ${formatCurrency(minBid)}`);
      return;
    }

    setIsSubmitting(true);
    try {
      await auctionsApi.placeBid(params.id as string, { amount });
      toast.success('Bid placed successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to place bid');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Skeleton className="aspect-square rounded-2xl" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/2" />
              <Skeleton className="h-32" />
              <Skeleton className="h-12" />
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!auction) return null;

  const minBid = currentBid
    ? currentBid + parseFloat(auction.bidIncrement)
    : parseFloat(auction.startPrice);

  const isEnded = auction.status === 'ENDED' || auction.status === 'COMPLETED';

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <Button variant="ghost" className="mb-6 -ml-2" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted">
              {auction.product?.images[0] ? (
                <Image
                  src={auction.product.images[0].url}
                  alt={auction.title}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Gavel className="w-24 h-24 text-muted-foreground/20" />
                </div>
              )}
              <div className="absolute top-4 left-4 flex gap-2">
                {!isEnded ? (
                  <Badge className="bg-red-500 gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    LIVE AUCTION
                  </Badge>
                ) : (
                  <Badge variant="secondary">ENDED</Badge>
                )}
              </div>
            </div>
          </div>

          {/* Auction Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                <Link href={`/sellers/${auction.vendor?.storeSlug}`} className="hover:text-primary transition-colors">
                  {auction.vendor?.storeName}
                </Link>
                {auction.vendor?.isVerified && (
                  <Badge variant="secondary" className="text-xs">Verified</Badge>
                )}
              </div>
              <h1 className="text-2xl font-bold">{auction.title}</h1>
            </div>

            {/* Current Bid */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Current Bid</p>
                    <p className="text-4xl font-bold text-primary">
                      {formatCurrency(currentBid || parseFloat(auction.startPrice))}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {totalBids} bid{totalBids !== 1 ? 's' : ''} ·
                      Starting price: {formatCurrency(parseFloat(auction.startPrice))}
                    </p>
                  </div>
                  <div className="text-right">
                    <Users className="w-5 h-5 text-muted-foreground mb-1 ml-auto" />
                    <span className="text-2xl font-bold">{totalBids}</span>
                    <p className="text-xs text-muted-foreground">bids</p>
                  </div>
                </div>

                {/* Timer */}
                {!isEnded && <AuctionTimer endTime={endTime || auction.endTime} />}

                {isEnded && (
                  <div className="p-4 bg-muted rounded-lg text-center">
                    <p className="font-semibold">This auction has ended</p>
                    {auction.winnerId === user?.id && (
                      <p className="text-green-600 mt-1">🎉 You won this auction!</p>
                    )}
                  </div>
                )}

                {/* Buy Now */}
                {auction.buyNowPrice && !isEnded && (
                  <div className="border-t border-border pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Buy It Now</p>
                        <p className="text-xl font-bold">{formatCurrency(parseFloat(auction.buyNowPrice))}</p>
                      </div>
                      <Button variant="outline">Buy Now</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Bid Form */}
            {!isEnded && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Place Your Bid</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Minimum bid: <strong>{formatCurrency(minBid)}</strong>
                  </p>
                  <div className="flex gap-3">
                    <div className="relative flex-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                      <Input
                        type="number"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        className="pl-7"
                        step={parseFloat(auction.bidIncrement) || 1}
                        min={minBid}
                      />
                    </div>
                    <Button
                      onClick={handlePlaceBid}
                      disabled={isSubmitting}
                      className="gap-2 min-w-28"
                    >
                      <Gavel className="w-4 h-4" />
                      {isSubmitting ? 'Bidding...' : 'Place Bid'}
                    </Button>
                  </div>

                  <div className="flex items-start gap-2 text-xs text-muted-foreground p-3 bg-muted rounded-lg">
                    <Shield className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                    <span>By placing a bid you commit to buying this item if you win. All bids are binding.</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Bid History */}
            {recentBids.length > 0 && (
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Bid History</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {recentBids.map((bid, i) => (
                      <div key={bid.id || i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="text-xs">
                              {bid.user?.firstName?.[0] || '?'}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-muted-foreground">
                            {bid.user?.firstName || 'Bidder'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{formatCurrency(parseFloat(bid.amount))}</span>
                          {i === 0 && <Badge variant="secondary" className="text-xs">Highest</Badge>}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
