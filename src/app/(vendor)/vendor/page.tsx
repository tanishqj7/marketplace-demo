'use client';

import { useQuery } from '@tanstack/react-query';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import {
  Package, ShoppingBag, DollarSign, Star, TrendingUp, Plus,
  ArrowUpRight, Eye, Users
} from 'lucide-react';
import Link from 'next/link';
import apiClient from '@/lib/api/client';
import Image from 'next/image';

export default function VendorDashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['vendor', 'analytics'],
    queryFn: () => apiClient.get('/vendor/analytics'),
  });

  const analytics = data?.data?.data;

  const revenueData = [
    { month: 'Jan', revenue: 4200 },
    { month: 'Feb', revenue: 5800 },
    { month: 'Mar', revenue: 4900 },
    { month: 'Apr', revenue: 7200 },
    { month: 'May', revenue: 6100 },
    { month: 'Jun', revenue: 8400 },
  ];

  const stats = [
    {
      label: 'Total Revenue',
      value: formatCurrency(analytics?.totalRevenue || 0),
      icon: DollarSign,
      color: 'text-green-600',
      bg: 'bg-green-100 dark:bg-green-900',
      change: '+12.5%',
    },
    {
      label: 'Total Orders',
      value: analytics?.totalOrders || 0,
      icon: ShoppingBag,
      color: 'text-blue-600',
      bg: 'bg-blue-100 dark:bg-blue-900',
      change: '+8.2%',
    },
    {
      label: 'Store Rating',
      value: `${(analytics?.rating || 0).toFixed(1)} ★`,
      icon: Star,
      color: 'text-yellow-600',
      bg: 'bg-yellow-100 dark:bg-yellow-900',
      change: `${analytics?.totalReviews || 0} reviews`,
    },
    {
      label: 'Active Products',
      value: 0,
      icon: Package,
      color: 'text-purple-600',
      bg: 'bg-purple-100 dark:bg-purple-900',
      change: 'View all',
    },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Seller Dashboard</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage your store and track performance</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/vendor/products">
              <Package className="w-4 h-4 mr-2" />
              Products
            </Link>
          </Button>
          <Button asChild>
            <Link href="/vendor/products/new">
              <Plus className="w-4 h-4 mr-2" />
              New Product
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg, change }) => (
          <Card key={label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <span className="text-xs text-muted-foreground">{change}</span>
              </div>
              <div className="text-2xl font-bold">{value}</div>
              <p className="text-sm text-muted-foreground mt-1">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Revenue Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Revenue Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(value: number) => [formatCurrency(value), 'Revenue']} />
              <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Top Products</CardTitle>
          </CardHeader>
          <CardContent>
            {analytics?.topProducts?.length > 0 ? (
              <div className="space-y-3">
                {analytics.topProducts.map((product: any) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {product.images?.[0] && (
                        <Image src={product.images[0].url} alt={product.title} fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{product.title}</p>
                      <p className="text-xs text-muted-foreground">{product.salesCount} sales</p>
                    </div>
                    <span className="text-sm font-semibold">{formatCurrency(parseFloat(product.price))}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-6">No products yet</p>
            )}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Orders</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/vendor/orders">View all</Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {analytics?.recentOrders?.length > 0 ? (
              <div className="space-y-3">
                {analytics.recentOrders.map((item: any) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {item.product?.images?.[0] && (
                        <Image src={item.product.images[0].url} alt={item.title} fill className="object-cover" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.order?.buyer?.firstName} {item.order?.buyer?.lastName}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">{formatCurrency(parseFloat(item.subtotal))}</p>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          item.order?.status === 'DELIVERED' ? 'border-green-300 text-green-700' :
                          item.order?.status === 'SHIPPED' ? 'border-blue-300 text-blue-700' :
                          'border-yellow-300 text-yellow-700'
                        }`}
                      >
                        {item.order?.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-6">No orders yet</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
