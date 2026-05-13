'use client';

import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '@/lib/api/orders';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Package, ChevronRight, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const statusColors: Record<string, string> = {
  PENDING: 'border-yellow-300 text-yellow-700 bg-yellow-50 dark:bg-yellow-950',
  PAID: 'border-blue-300 text-blue-700 bg-blue-50 dark:bg-blue-950',
  PROCESSING: 'border-purple-300 text-purple-700 bg-purple-50 dark:bg-purple-950',
  SHIPPED: 'border-indigo-300 text-indigo-700 bg-indigo-50 dark:bg-indigo-950',
  DELIVERED: 'border-green-300 text-green-700 bg-green-50 dark:bg-green-950',
  CANCELLED: 'border-red-300 text-red-700 bg-red-50 dark:bg-red-950',
};

export default function OrdersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['orders', 'my'],
    queryFn: () => ordersApi.getMyOrders({ limit: 20 }),
  });

  const orders = data?.data?.data || [];

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">My Orders</h1>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-32 rounded-xl" />)}
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
          <h3 className="text-xl font-semibold mb-2">No orders yet</h3>
          <p className="text-muted-foreground mb-6">Start shopping to see your orders here.</p>
          <Button asChild><Link href="/">Start Shopping</Link></Button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order: any) => (
            <Card key={order.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-0">
                {/* Order Header */}
                <div className="px-5 py-3 bg-muted/50 border-b border-border flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-muted-foreground">Order #{order.orderNumber}</span>
                    <span className="text-muted-foreground">·</span>
                    <span className="text-muted-foreground">{formatDate(order.createdAt)}</span>
                  </div>
                  <Badge variant="outline" className={`text-xs ${statusColors[order.status] || ''}`}>
                    {order.status.replace('_', ' ')}
                  </Badge>
                </div>

                {/* Items */}
                <div className="px-5 py-4">
                  <div className="space-y-3">
                    {order.items?.slice(0, 2).map((item: any) => (
                      <div key={item.id} className="flex items-center gap-3">
                        <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                          {item.product?.images?.[0] && (
                            <Image src={item.product.images[0].url} alt={item.title} fill className="object-cover" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{item.title}</p>
                          <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-sm font-semibold">{formatCurrency(parseFloat(item.subtotal))}</span>
                      </div>
                    ))}
                    {order.items?.length > 2 && (
                      <p className="text-xs text-muted-foreground">+{order.items.length - 2} more items</p>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-3 border-t border-border flex items-center justify-between">
                  <span className="font-semibold">
                    Total: {formatCurrency(parseFloat(order.total))}
                  </span>
                  <Button variant="outline" size="sm" asChild>
                    <Link href={`/orders/${order.id}`} className="gap-1">
                      View Details
                      <ChevronRight className="w-3 h-3" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
