'use client';

import { X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';
import Link from 'next/link';

export default function CartDrawer() {
  const { isCartOpen, setCartOpen, items, updateQuantity, removeItem, getSubtotal } = useCartStore();

  const subtotal = getSubtotal();

  const drawerVariants = {
    hidden: { x: '100%' },
    visible: { 
      x: 0, 
      transition: { 
        type: 'spring' as const, 
        stiffness: 300, 
        damping: 30 
      } 
    },
    exit: { 
      x: '100%', 
      transition: { duration: 0.3 } 
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' as const }
    })
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[110] bg-black/40 backdrop-blur-sm"
          />

          <motion.div
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 z-[120] w-full max-w-md h-full bg-white shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 md:p-8 border-b border-black/5">
              <div className="flex flex-col">
                <h2 className="text-xl font-serif text-brand-dark">Pesanan Anda</h2>
                <p className="text-[10px] font-medium tracking-widest text-brand-dark/40 uppercase">
                  {items.length} item(s) selected
                </p>
              </div>
              <button 
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-black/5 rounded-full transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-50">
                  <ShoppingBag className="w-12 h-12 stroke-[1]" />
                  <p className="text-sm font-light tracking-widest uppercase">Keranjang Kosong</p>
                </div>
              ) : (
                items.map((item, i) => (
                  <motion.div
                    key={`${item.id}-${i}`}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    custom={i}
                    className="flex gap-4 group"
                  >
                    <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-black/5 flex-shrink-0">
                      <Image
                        src={`https://loremflickr.com/800/800/food,${(item.imageKeyword || 'food').replace(/ /g, ',')}`}
                        alt={item.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        unoptimized
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm font-medium text-brand-dark leading-tight">{item.name}</h3>
                          {item.customizations?.topping && item.customizations.topping.length > 0 && (
                            <p className="text-[10px] text-brand-dark/40 mt-1">
                              +{item.customizations.topping.map(t => t.name).join(', ')}
                            </p>
                          )}
                        </div>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-brand-dark/20 hover:text-brand-red transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-6 h-6 border border-black/10 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-medium w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-6 h-6 border border-black/10 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium text-brand-dark tabular-nums">
                          Rp {(item.totalPrice || 0).toLocaleString('id-ID')}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-8 border-t border-black/5 bg-white/80 backdrop-blur-md">
                <div className="flex items-center justify-between mb-8">
                  <span className="text-xs font-bold tracking-[0.2em] uppercase text-brand-dark/40">Subtotal</span>
                  <span className="text-2xl font-serif text-brand-dark">Rp {(subtotal || 0).toLocaleString('id-ID')}</span>
                </div>
                
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="group relative w-full bg-brand-dark hover:bg-brand-red text-white py-5 rounded-2xl flex items-center justify-center gap-3 transition-all duration-500 overflow-hidden"
                >
                  <span className="text-[10px] font-light tracking-[0.4em] uppercase z-10 transition-transform duration-500 group-hover:scale-105">Checkout Sekarang</span>
                  <ArrowRight className="w-4 h-4 z-10 translate-x-0 group-hover:translate-x-2 transition-transform duration-500" />
                </Link>
                
                <p className="text-[9px] text-center text-brand-dark/30 mt-6 tracking-widest uppercase">
                  Prices include applicable taxes and service fees.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function ShoppingBag(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
