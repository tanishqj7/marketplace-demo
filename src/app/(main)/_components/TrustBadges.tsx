'use client';

import { Shield, Truck, RefreshCw, CreditCard } from 'lucide-react';

const badges = [
  {
    icon: Shield,
    title: 'Buyer Protection',
    desc: '100% money-back guarantee',
    iconClass: 'text-blue-600',
    bgClass: 'bg-blue-50 dark:bg-blue-950/50',
    borderClass: 'border-blue-100 dark:border-blue-900',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'On all orders over $50',
    iconClass: 'text-emerald-600',
    bgClass: 'bg-emerald-50 dark:bg-emerald-950/50',
    borderClass: 'border-emerald-100 dark:border-emerald-900',
  },
  {
    icon: RefreshCw,
    title: '30-Day Returns',
    desc: 'Hassle-free returns policy',
    iconClass: 'text-orange-600',
    bgClass: 'bg-orange-50 dark:bg-orange-950/50',
    borderClass: 'border-orange-100 dark:border-orange-900',
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    desc: '256-bit SSL encryption',
    iconClass: 'text-violet-600',
    bgClass: 'bg-violet-50 dark:bg-violet-950/50',
    borderClass: 'border-violet-100 dark:border-violet-900',
  },
];

export function TrustBadges() {
  return (
    <section className="border-y border-border bg-gradient-to-r from-slate-50 via-white to-slate-50 dark:from-slate-900/50 dark:via-background dark:to-slate-900/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map(({ icon: Icon, title, desc, iconClass, bgClass, borderClass }) => (
            <div
              key={title}
              className={`flex items-center gap-3.5 p-4 rounded-2xl border ${bgClass} ${borderClass} group hover:scale-[1.02] transition-transform duration-200`}
            >
              <div className={`w-11 h-11 rounded-xl ${bgClass} ${borderClass} border flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${iconClass}`} />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground">{title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
