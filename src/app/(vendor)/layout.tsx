'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Package, ShoppingBag, Gavel, TrendingUp,
  Settings, MessageSquare, Star, Wallet, BarChart2, RefreshCw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header/Header';
import { CartDrawer } from '@/components/cart/CartDrawer';

const navItems = [
  { href: '/vendor', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { href: '/vendor/products', icon: Package, label: 'Products' },
  { href: '/vendor/auctions', icon: Gavel, label: 'Auctions' },
  { href: '/vendor/orders', icon: ShoppingBag, label: 'Orders' },
  { href: '/vendor/returns', icon: RefreshCw, label: 'Returns' },
  { href: '/vendor/analytics', icon: BarChart2, label: 'Analytics' },
  { href: '/vendor/reviews', icon: Star, label: 'Reviews' },
  { href: '/vendor/payouts', icon: Wallet, label: 'Payouts' },
  { href: '/vendor/settings', icon: Settings, label: 'Settings' },
];

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-muted/30 hidden lg:flex flex-col pt-6 pb-8 px-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
            Seller Hub
          </p>
          <nav className="space-y-1 flex-1">
            {navItems.map(({ href, icon: Icon, label, exact }) => {
              const isActive = exact ? pathname === href : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground font-medium'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-border">
            <Link href="/" className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground">
              ← Back to Marketplace
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
      <CartDrawer />
    </div>
  );
}
