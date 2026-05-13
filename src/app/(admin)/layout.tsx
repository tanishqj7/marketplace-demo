'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Users, Store, Package, ShoppingBag, Gavel,
  Flag, MessageSquare, BarChart2, Settings, RefreshCw, CreditCard
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Header } from '@/components/layout/header/Header';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { href: '/admin/users', icon: Users, label: 'Users' },
  { href: '/admin/vendors', icon: Store, label: 'Vendors' },
  { href: '/admin/products', icon: Package, label: 'Products' },
  { href: '/admin/auctions', icon: Gavel, label: 'Auctions' },
  { href: '/admin/orders', icon: ShoppingBag, label: 'Orders' },
  { href: '/admin/returns', icon: RefreshCw, label: 'Returns' },
  { href: '/admin/disputes', icon: Flag, label: 'Disputes' },
  { href: '/admin/transactions', icon: CreditCard, label: 'Transactions' },
  { href: '/admin/analytics', icon: BarChart2, label: 'Analytics' },
  { href: '/admin/settings', icon: Settings, label: 'Settings' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex flex-1">
        <aside className="w-64 border-r border-border bg-slate-900 dark:bg-slate-950 hidden lg:flex flex-col pt-6 pb-8 px-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4 px-2">
            Admin Panel
          </p>
          <nav className="space-y-0.5 flex-1">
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
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="pt-4 border-t border-slate-800">
            <Link href="/" className="flex items-center gap-2 px-3 py-2 text-sm text-slate-400 hover:text-white">
              ← Back to Marketplace
            </Link>
          </div>
        </aside>

        <main className="flex-1 p-6 overflow-auto bg-muted/20">
          {children}
        </main>
      </div>
      <CartDrawer />
    </div>
  );
}
