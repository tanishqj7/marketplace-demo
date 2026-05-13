'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, Star, ShoppingCart, BadgeCheck, Truck } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCartStore } from '@/stores/cartStore';
import { formatCurrency } from '@/lib/utils';

interface ProductCardProps {
  product: {
    id: string;
    title: string;
    slug: string;
    price: number;
    comparePrice?: number;
    rating: number;
    reviewCount: number;
    images: Array<{ url: string; alt?: string }>;
    condition: string;
    vendor: { storeName: string; isVerified: boolean };
    inventory?: { quantity: number };
    freeShipping?: boolean;
    type?: string;
  };
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, isLoading } = useCartStore();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [added, setAdded] = useState(false);

  const primaryImage = product.images[0];
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;
  const isOutOfStock = product.inventory?.quantity === 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    await addItem(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="h-full"
    >
      <div className="h-full bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 group flex flex-col">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Link href={`/products/${product.slug}`}>
            {primaryImage && !imageError ? (
              <Image
                src={primaryImage.url}
                alt={primaryImage.alt || product.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-muted/50">
                <ShoppingCart className="w-14 h-14 text-muted-foreground/20" />
              </div>
            )}
          </Link>

          {/* Badges top-left */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5">
            {discount > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-lg shadow">
                -{discount}%
              </span>
            )}
            {product.freeShipping && (
              <span className="bg-emerald-500 text-white text-xs font-medium px-2 py-0.5 rounded-lg shadow flex items-center gap-1">
                <Truck className="w-3 h-3" /> Free
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button
            className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
              isWishlisted
                ? 'bg-red-500 opacity-100'
                : 'bg-white/90 opacity-0 group-hover:opacity-100 hover:bg-white'
            }`}
            onClick={(e) => {
              e.preventDefault();
              setIsWishlisted(!isWishlisted);
            }}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? 'fill-white text-white' : 'text-gray-600'}`}
            />
          </button>

          {/* Quick add overlay */}
          {!isOutOfStock && (
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <button
                onClick={handleAddToCart}
                disabled={isLoading}
                className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                {added ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    Added!
                  </span>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </>
                )}
              </button>
            </div>
          )}

          {isOutOfStock && (
            <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px] flex items-center justify-center">
              <span className="bg-background border border-border text-foreground text-sm font-semibold px-4 py-1.5 rounded-full shadow">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1 gap-2">
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground truncate">{product.vendor.storeName}</span>
            {product.vendor.isVerified && (
              <BadgeCheck className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
            )}
          </div>

          <Link href={`/products/${product.slug}`} className="flex-1">
            <h3 className="text-sm font-semibold line-clamp-2 hover:text-primary transition-colors leading-snug">
              {product.title}
            </h3>
          </Link>

          {product.reviewCount > 0 && (
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3 h-3 ${
                      star <= Math.round(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-muted-foreground/25'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
            </div>
          )}

          <div className="mt-auto pt-1">
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-extrabold text-foreground">
                {formatCurrency(product.price)}
              </span>
              {product.comparePrice && product.comparePrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  {formatCurrency(product.comparePrice)}
                </span>
              )}
            </div>
            {product.condition !== 'NEW' && (
              <span className="text-xs text-muted-foreground">{product.condition}</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
