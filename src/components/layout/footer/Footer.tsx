'use client';

import Link from 'next/link';
import { Package, Facebook, Twitter, Instagram, Youtube, ArrowRight } from 'lucide-react';

const footerLinks = {
  'Buy': [
    { label: 'Registration', href: '/register' },
    { label: 'Buyer Protection', href: '/buyer-protection' },
    { label: 'Help & Contact', href: '/help' },
    { label: 'Stores', href: '/stores' },
  ],
  'Sell': [
    { label: 'Start Selling', href: '/vendor/onboarding' },
    { label: 'Learn to Sell', href: '/sell/learn' },
    { label: 'Seller Tools', href: '/vendor/dashboard' },
    { label: 'Fee Calculator', href: '/fees' },
  ],
  'About': [
    { label: 'Company', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Blog', href: '/blog' },
  ],
  'Help': [
    { label: 'Help Center', href: '/help' },
    { label: 'Shipping', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'Contact Us', href: '/contact' },
  ],
};

const socials = [
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Youtube, href: '#', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 mt-20">
      {/* CTA banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600">
        <div className="container mx-auto px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-2xl font-extrabold tracking-tight">Start selling today</h3>
            <p className="text-white/70 text-sm mt-1">
              Join 500,000+ sellers and reach millions of buyers worldwide.
            </p>
          </div>
          <Link
            href="/vendor/onboarding"
            className="flex items-center gap-2 bg-white text-indigo-600 font-bold text-sm px-6 py-3 rounded-xl hover:bg-white/90 transition-colors flex-shrink-0"
          >
            Get Started Free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Links grid */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-10 mb-12">
          {/* Brand column */}
          <div className="sm:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">
                Market<span className="text-indigo-400">place</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              The premier marketplace for buying and selling anything, with buyer protection on every purchase.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl bg-slate-800 dark:bg-slate-900 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span>© {new Date().getFullYear()} Marketplace. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
