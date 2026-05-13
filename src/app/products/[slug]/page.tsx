'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { productsApi } from '@/lib/api/products';
import { useCartStore } from '@/stores/cartStore';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  ShoppingCart, Heart, Share2, Shield, Truck, RefreshCw, Star,
  ChevronRight, Minus, Plus, ArrowLeft, Zap, Package
} from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { toast } from 'sonner';
import { MainLayout } from '@/components/layout/MainLayout';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem, isLoading: cartLoading } = useCartStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['product', params.slug],
    queryFn: () => productsApi.getBySlug(params.slug as string),
  });

  const product = data?.data?.data;

  if (isLoading) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-4">
              <Skeleton className="aspect-square rounded-2xl" />
              <div className="grid grid-cols-5 gap-2">
                {[...Array(5)].map((_, i) => <Skeleton key={i} className="aspect-square rounded-lg" />)}
              </div>
            </div>
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-12 w-1/2" />
              <Skeleton className="h-32" />
              <Skeleton className="h-12" />
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!product) return null;

  const images = product.images || [];
  const primaryImage = images[selectedImage];
  const selectedVariantData = product.variants?.find((v: any) => v.id === selectedVariant);
  const displayPrice = selectedVariantData
    ? parseFloat(selectedVariantData.price)
    : parseFloat(product.price);
  const comparePrice = selectedVariantData?.comparePrice
    ? parseFloat(selectedVariantData.comparePrice)
    : product.comparePrice ? parseFloat(product.comparePrice) : null;
  const discount = comparePrice ? Math.round(((comparePrice - displayPrice) / comparePrice) * 100) : 0;
  const inStock = product.inventory?.quantity > 0;
  const stockCount = product.inventory?.quantity || 0;

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/search?category=${product.category?.slug}`} className="hover:text-foreground transition-colors">
            {product.category?.name}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-foreground truncate max-w-48">{product.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted mb-4 group">
              {primaryImage ? (
                <Image
                  src={primaryImage.url}
                  alt={primaryImage.alt || product.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <Package className="w-24 h-24 text-muted-foreground/20" />
                </div>
              )}
              {discount > 0 && (
                <Badge className="absolute top-4 left-4 bg-red-500 hover:bg-red-500">-{discount}%</Badge>
              )}
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {images.map((img: any, i: number) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      i === selectedImage ? 'border-primary' : 'border-transparent hover:border-muted-foreground'
                    }`}
                  >
                    <Image src={img.url} alt={`Product ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Vendor */}
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={product.vendor?.logo} />
                <AvatarFallback className="text-xs">{product.vendor?.storeName?.[0]}</AvatarFallback>
              </Avatar>
              <Link href={`/sellers/${product.vendor?.storeSlug}`} className="text-sm text-primary hover:underline">
                {product.vendor?.storeName}
              </Link>
              {product.vendor?.isVerified && (
                <Zap className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
              )}
            </div>

            <h1 className="text-2xl font-bold leading-snug">{product.title}</h1>

            {/* Rating */}
            {product.reviewCount > 0 && (
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1,2,3,4,5].map((s) => (
                    <Star key={s} className={`w-4 h-4 ${s <= Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                </span>
              </div>
            )}

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold">{formatCurrency(displayPrice)}</span>
              {comparePrice && comparePrice > displayPrice && (
                <span className="text-xl text-muted-foreground line-through">{formatCurrency(comparePrice)}</span>
              )}
              {discount > 0 && (
                <Badge className="bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 hover:bg-red-100">
                  Save {discount}%
                </Badge>
              )}
            </div>

            <Separator />

            {/* Condition */}
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Condition:</span>
              <Badge variant="outline">{product.condition?.replace('_', ' ')}</Badge>
            </div>

            {/* Variants */}
            {product.variants && product.variants.length > 0 && (
              <div>
                <p className="text-sm font-medium mb-3">Options</p>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v: any) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v.id === selectedVariant ? null : v.id)}
                      className={`px-4 py-2 rounded-lg border text-sm transition-colors ${
                        v.id === selectedVariant
                          ? 'border-primary bg-primary/10 text-primary font-medium'
                          : 'border-border hover:border-muted-foreground'
                      }`}
                    >
                      {v.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium">Quantity:</span>
              <div className="flex items-center gap-2">
                <button
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted disabled:opacity-50"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity === 1}
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-10 text-center font-medium">{quantity}</span>
                <button
                  className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-muted disabled:opacity-50"
                  onClick={() => setQuantity((q) => q + 1)}
                  disabled={stockCount > 0 && quantity >= stockCount}
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              {stockCount > 0 && stockCount <= 10 && (
                <span className="text-sm text-orange-500">Only {stockCount} left!</span>
              )}
            </div>

            {/* Stock Status */}
            {!inStock ? (
              <Badge variant="secondary" className="text-sm">Out of Stock</Badge>
            ) : (
              <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 hover:bg-green-100">
                In Stock
              </Badge>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                className="flex-1 gap-2"
                size="lg"
                onClick={() => addItem(product.id, selectedVariant || undefined, quantity)}
                disabled={!inStock || cartLoading}
              >
                <ShoppingCart className="w-5 h-5" />
                {inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={isWishlisted ? 'border-red-300 text-red-500' : ''}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { icon: Shield, text: 'Buyer Protection' },
                { icon: Truck, text: product.freeShipping ? 'Free Shipping' : 'Tracked Shipping' },
                { icon: RefreshCw, text: '30-Day Returns' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 p-3 bg-muted/50 rounded-xl text-center">
                  <Icon className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground leading-tight">{text}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        {product.reviews && product.reviews.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold mb-6">Customer Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.reviews.map((review: any) => (
                <div key={review.id} className="border border-border rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={review.user?.avatar} />
                      <AvatarFallback>{review.user?.firstName?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm">{review.user?.firstName} {review.user?.lastName}</p>
                        {review.isVerified && (
                          <Badge variant="secondary" className="text-xs">Verified Purchase</Badge>
                        )}
                      </div>
                      <div className="flex mt-1 mb-2">
                        {[1,2,3,4,5].map((s) => (
                          <Star key={s} className={`w-3 h-3 ${s <= review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted'}`} />
                        ))}
                      </div>
                      {review.title && <p className="font-medium text-sm mb-1">{review.title}</p>}
                      <p className="text-sm text-muted-foreground">{review.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </MainLayout>
  );
}
