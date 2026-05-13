'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categories = [
  { name: 'Electronics', emoji: '💻', slug: 'electronics', count: '2.1M+', from: 'from-blue-500', to: 'to-cyan-400', shadow: 'shadow-blue-200 dark:shadow-blue-900' },
  { name: 'Fashion', emoji: '👗', slug: 'fashion', count: '3.5M+', from: 'from-pink-500', to: 'to-rose-400', shadow: 'shadow-pink-200 dark:shadow-pink-900' },
  { name: 'Home & Garden', emoji: '🏡', slug: 'home-garden', count: '1.8M+', from: 'from-emerald-500', to: 'to-green-400', shadow: 'shadow-emerald-200 dark:shadow-emerald-900' },
  { name: 'Sports', emoji: '⚽', slug: 'sports', count: '890K+', from: 'from-orange-500', to: 'to-amber-400', shadow: 'shadow-orange-200 dark:shadow-orange-900' },
  { name: 'Books', emoji: '📚', slug: 'books', count: '500K+', from: 'from-yellow-500', to: 'to-lime-400', shadow: 'shadow-yellow-200 dark:shadow-yellow-900' },
  { name: 'Technology', emoji: '🖥️', slug: 'technology', count: '1.2M+', from: 'from-violet-500', to: 'to-purple-400', shadow: 'shadow-violet-200 dark:shadow-violet-900' },
  { name: 'Automotive', emoji: '🚗', slug: 'automotive', count: '340K+', from: 'from-red-500', to: 'to-orange-400', shadow: 'shadow-red-200 dark:shadow-red-900' },
  { name: 'Jewelry', emoji: '💎', slug: 'jewelry', count: '280K+', from: 'from-cyan-500', to: 'to-blue-400', shadow: 'shadow-cyan-200 dark:shadow-cyan-900' },
];

export function CategoryGrid() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Shop by Category</h2>
          <p className="text-muted-foreground text-sm mt-1.5">
            Explore millions of items across all categories
          </p>
        </div>
        <Link
          href="/search"
          className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          All categories <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.055, duration: 0.4 }}
          >
            <Link href={`/search?category=${cat.slug}`} className="block group text-center">
              <motion.div
                whileHover={{ scale: 1.08, y: -4 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className={`bg-gradient-to-br ${cat.from} ${cat.to} rounded-2xl p-4 sm:p-5 mb-3 flex items-center justify-center shadow-lg ${cat.shadow} group-hover:shadow-xl transition-shadow duration-300 mx-auto w-14 h-14 sm:w-16 sm:h-16`}
              >
                <span className="text-2xl sm:text-3xl">{cat.emoji}</span>
              </motion.div>
              <p className="text-xs font-semibold text-foreground leading-tight">{cat.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{cat.count}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
