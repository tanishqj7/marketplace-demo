'use client';

import { useQuery } from '@tanstack/react-query';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import {
  Users, Package, ShoppingBag, DollarSign, TrendingUp, AlertTriangle,
  CheckCircle, Clock, Store, Flag, Gavel
} from 'lucide-react';
import Link from 'next/link';
import apiClient from '@/lib/api/client';

export default function AdminDashboardPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => apiClient.get('/admin/dashboard'),
  });

  const stats = data?.data?.data;

  const revenueData = [
    { month: 'Jan', gmv: 42000, commission: 2100 },
    { month: 'Feb', gmv: 58000, commission: 2900 },
    { month: 'Mar', gmv: 49000, commission: 2450 },
    { month: 'Apr', gmv: 72000, commission: 3600 },
    { month: 'May', gmv: 61000, commission: 3050 },
    { month: 'Jun', gmv: 84000, commission: 4200 },
  ];

  const statusData = [
    { name: 'Delivered', value: 62, color: '#22c55e' },
    { name: 'Processing', value: 18, color: '#3b82f6' },
    { name: 'Shipped', value: 12, color: '#8b5cf6' },
    { name: 'Cancelled', value: 8, color: '#ef4444' },
  ];

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers?.toLocaleString() || '—', icon: Users, color: 'text-blue-600', bg: 'bg-blue-100 dark:bg-blue-900' },
    { label: 'Total Vendors', value: stats?.totalVendors?.toLocaleString() || '—', icon: Store, color: 'text-purple-600', bg: 'bg-purple-100 dark:bg-purple-900' },
    { label: 'Total Products', value: stats?.totalProducts?.toLocaleString() || '—', icon: Package, color: 'text-orange-600', bg: 'bg-orange-100 dark:bg-orange-900' },
    { label: 'Total Orders', value: stats?.totalOrders?.toLocaleString() || '—', icon: ShoppingBag, color: 'text-green-600', bg: 'bg-green-100 dark:bg-green-900' },
    { label: 'Platform Revenue', value: formatCurrency(parseFloat(stats?.totalRevenue || '0') * 0.05), icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100 dark:bg-emerald-900' },
    { label: 'Pending Vendors', value: stats?.pendingVendors || 0, icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-100 dark:bg-yellow-900', alert: stats?.pendingVendors > 0 },
    { label: 'Products to Review', value: stats?.pendingProducts || 0, icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-100 dark:bg-red-900', alert: stats?.pendingProducts > 0 },
    { label: 'Open Disputes', value: stats?.openDisputes || 0, icon: Flag, color: 'text-rose-600', bg: 'bg-rose-100 dark:bg-rose-900', alert: stats?.openDisputes > 0 },
  ];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}
        </div>
        <Skeleton className="h-64 rounded-xl" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Platform overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, bg, alert }) => (
          <Card key={label} className={alert ? 'border-orange-300 dark:border-orange-700' : ''}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                {alert && <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />}
              </div>
              <div className="text-2xl font-bold">{value}</div>
              <p className="text-sm text-muted-foreground mt-1">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Approve Vendors', href: '/admin/vendors?status=PENDING', icon: CheckCircle, badge: stats?.pendingVendors },
          { label: 'Review Products', href: '/admin/products?status=PENDING_REVIEW', icon: Package, badge: stats?.pendingProducts },
          { label: 'Handle Disputes', href: '/admin/disputes', icon: Flag, badge: stats?.openDisputes },
          { label: 'Manage Auctions', href: '/admin/auctions', icon: Gavel },
        ].map(({ label, href, icon: Icon, badge }) => (
          <Button key={label} variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
            <Link href={href}>
              <div className="relative">
                <Icon className="w-6 h-6" />
                {badge ? (
                  <Badge className="absolute -top-2 -right-2 h-4 w-4 p-0 text-xs flex items-center justify-center">
                    {badge}
                  </Badge>
                ) : null}
              </div>
              <span className="text-xs">{label}</span>
            </Link>
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <TrendingUp className="w-5 h-5 text-primary" />
              GMV & Commission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => [formatCurrency(v)]} />
                <Bar dataKey="gmv" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} opacity={0.7} name="GMV" />
                <Bar dataKey="commission" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Commission" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Order Status */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Order Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {statusData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [`${v}%`, 'Share']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {statusData.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
