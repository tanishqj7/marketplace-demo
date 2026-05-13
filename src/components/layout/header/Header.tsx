'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Search, ShoppingCart, Bell, Menu, X, ChevronDown, Sun, Moon, Package, Sparkles } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getInitials } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { searchApi } from '@/lib/api/products';
import { useDebounce } from '@/hooks/useDebounce';

const categories = [
  'Electronics', 'Fashion', 'Home & Garden', 'Sports', 'Toys & Games',
  'Art & Collectibles', 'Books', 'Automotive', 'Health & Beauty',
];

export function Header() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { itemCount, openCart } = useCartStore();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (debouncedSearch.length >= 2) {
      searchApi.suggestions(debouncedSearch).then((res) => {
        setSuggestions(res.data.data || []);
        setShowSuggestions(true);
      }).catch(() => {});
    } else {
      setShowSuggestions(false);
    }
  }, [debouncedSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSuggestions(false);
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-200 ${scrolled ? 'shadow-md' : 'shadow-sm'} bg-background/95 backdrop-blur-sm border-b border-border`}>
      {/* Promo bar */}
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white text-xs py-2 text-center font-medium">
        <span className="flex items-center justify-center gap-2">
          <Sparkles className="w-3 h-3" />
          Free shipping on orders over $50 · 30-day returns · Buyer protection on every purchase
        </span>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center h-16 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-indigo-200 dark:group-hover:shadow-indigo-900 transition-shadow">
              <Package className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-black text-foreground hidden sm:block tracking-tight">
              Market<span className="text-primary">place</span>
            </span>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-2xl relative">
            <form onSubmit={handleSearch} className="flex rounded-xl overflow-hidden border border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all bg-muted/40">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search products, brands, and more..."
                  className="w-full pl-10 pr-3 h-10 bg-transparent border-0 text-sm focus:outline-none placeholder:text-muted-foreground"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                />
              </div>
              <button
                type="submit"
                className="px-5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold transition-colors flex items-center gap-1.5"
              >
                Search
              </button>
            </form>

            {/* Suggestions */}
            <AnimatePresence>
              {showSuggestions && suggestions.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 bg-background border border-border rounded-xl shadow-xl mt-1.5 z-50 overflow-hidden"
                >
                  {suggestions.map((item) => (
                    <button
                      key={item.id}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-muted text-left transition-colors"
                      onClick={() => {
                        router.push(`/products/${item.slug}`);
                        setShowSuggestions(false);
                      }}
                    >
                      {item.images?.[0] && (
                        <img src={item.images[0].url} alt="" className="w-8 h-8 object-cover rounded-lg" />
                      )}
                      <span className="text-sm">{item.title}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-0.5">
            {/* Theme toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="relative w-9 h-9 rounded-xl"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            </Button>

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              className="relative w-9 h-9 rounded-xl"
              onClick={openCart}
            >
              <ShoppingCart className="w-4.5 h-4.5" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center px-1">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Button>

            {isAuthenticated && (
              <Button variant="ghost" size="icon" className="relative w-9 h-9 rounded-xl">
                <Bell className="w-4.5 h-4.5" />
              </Button>
            )}

            {/* User menu */}
            {isAuthenticated && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 hidden sm:flex h-9 px-2 rounded-xl">
                    <Avatar className="h-7 w-7 ring-2 ring-primary/20">
                      <AvatarImage src={user.avatar || ''} />
                      <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                        {getInitials(user.firstName, user.lastName)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium max-w-[80px] truncate">{user.firstName}</span>
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl">
                  <div className="px-3 py-2.5">
                    <p className="text-sm font-bold">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/account">My Account</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders">My Orders</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/bids">My Bids</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/watchlist">Watchlist</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/account/wallet">Wallet</Link>
                  </DropdownMenuItem>
                  {user.role === 'SELLER' && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/vendor/dashboard">Seller Dashboard</Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  {(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN') && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link href="/admin/dashboard">Admin Panel</Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:text-destructive">
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden sm:flex items-center gap-2 ml-1">
                <Button variant="ghost" size="sm" asChild className="rounded-xl font-medium">
                  <Link href="/login">Sign In</Link>
                </Button>
                <Button size="sm" asChild className="rounded-xl font-semibold">
                  <Link href="/register">Register</Link>
                </Button>
              </div>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden w-9 h-9 rounded-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Category nav */}
        <nav className="hidden md:flex items-center gap-0.5 pb-2.5 overflow-x-auto scrollbar-none">
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/search?category=${cat.toLowerCase().replace(/ & /g, '-').replace(/\s+/g, '-')}`}
              className="text-sm text-muted-foreground hover:text-foreground whitespace-nowrap px-3 py-1 rounded-lg hover:bg-muted transition-colors"
            >
              {cat}
            </Link>
          ))}
          <Link
            href="/auctions"
            className="text-sm font-semibold text-red-500 hover:text-red-600 whitespace-nowrap px-3 py-1 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors flex items-center gap-1"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
            Live Auctions
          </Link>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-border sm:hidden overflow-hidden"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link href="/account" className="text-sm py-2 px-3 rounded-lg hover:bg-muted transition-colors">My Account</Link>
                  <Link href="/orders" className="text-sm py-2 px-3 rounded-lg hover:bg-muted transition-colors">My Orders</Link>
                  <Link href="/bids" className="text-sm py-2 px-3 rounded-lg hover:bg-muted transition-colors">My Bids</Link>
                  <button onClick={handleLogout} className="text-sm py-2 px-3 rounded-lg hover:bg-muted text-destructive text-left transition-colors">Sign Out</button>
                </>
              ) : (
                <>
                  <Button asChild className="rounded-xl"><Link href="/login">Sign In</Link></Button>
                  <Button variant="outline" asChild className="rounded-xl"><Link href="/register">Register</Link></Button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
