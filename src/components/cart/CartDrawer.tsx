'use client';

import { Fragment } from 'react';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function CartDrawer() {
  const { cart, isOpen, closeCart, updateItem, removeItem, subtotal, itemCount } = useCartStore();

  const shipping = subtotal >= 50 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent className="flex flex-col w-full sm:max-w-md p-0">
        <SheetHeader className="px-6 py-4 border-b">
          <SheetTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" />
              Cart
              {itemCount > 0 && (
                <Badge variant="secondary">{itemCount}</Badge>
              )}
            </span>
          </SheetTitle>
        </SheetHeader>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <AnimatePresence>
            {!cart?.items.length ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full py-16 text-center"
              >
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <h3 className="font-semibold text-lg mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Discover amazing deals and add items to your cart.
                </p>
                <Button asChild onClick={closeCart}>
                  <Link href="/search">Start Shopping</Link>
                </Button>
              </motion.div>
            ) : (
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex gap-4"
                  >
                    {/* Image */}
                    <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                      {item.product.images[0] ? (
                        <Image
                          src={item.product.images[0].url}
                          alt={item.product.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ShoppingBag className="w-8 h-8 text-muted-foreground/30" />
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-sm font-medium line-clamp-2 hover:text-primary transition-colors"
                      >
                        {item.product.title}
                      </Link>
                      {item.variant && (
                        <p className="text-xs text-muted-foreground mt-0.5">{item.variant.name}</p>
                      )}
                      <p className="text-xs text-muted-foreground">{item.product.vendor.storeName}</p>

                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold text-sm">
                          {formatCurrency(item.price * item.quantity)}
                        </span>

                        {/* Qty Controls */}
                        <div className="flex items-center gap-1">
                          <button
                            className="w-6 h-6 rounded border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            onClick={() => item.quantity > 1 ? updateItem(item.id, item.quantity - 1) : removeItem(item.id)}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                          <button
                            className="w-6 h-6 rounded border border-border flex items-center justify-center hover:bg-muted transition-colors"
                            onClick={() => updateItem(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                          <button
                            className="w-6 h-6 rounded border border-border flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-colors ml-1"
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {cart?.items.length ? (
          <div className="border-t px-6 py-4 space-y-4 bg-muted/30">
            {/* Shipping notice */}
            {shipping === 0 ? (
              <p className="text-sm text-green-600 font-medium text-center">
                ✓ Free shipping on your order!
              </p>
            ) : (
              <p className="text-sm text-muted-foreground text-center">
                Add {formatCurrency(50 - subtotal)} more for free shipping
              </p>
            )}

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                  {shipping === 0 ? 'FREE' : formatCurrency(shipping)}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold text-base pt-1">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <Button className="w-full gap-2" size="lg" asChild onClick={closeCart}>
              <Link href="/checkout">
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>

            <Button variant="outline" className="w-full" size="sm" asChild onClick={closeCart}>
              <Link href="/cart">View Full Cart</Link>
            </Button>
          </div>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
