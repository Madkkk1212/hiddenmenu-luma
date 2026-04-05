'use client';

import { ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { items, setCartOpen } = useCartStore();
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 px-6 md:px-12 flex items-center justify-between border-b border-black/5 bg-white/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center gap-2"
      >
        <h1 className="text-2xl font-serif tracking-[0.2em] font-light text-brand-dark">
          L U M A
        </h1>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        onClick={() => setCartOpen(true)}
        className="group relative p-2"
      >
        <ShoppingBag className="w-6 h-6 text-brand-dark transition-transform duration-300 group-hover:scale-110" strokeWidth={1} />
        <AnimatePresence>
          {itemCount > 0 && (
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute -top-1 -right-1 w-5 h-5 bg-brand-red text-white text-[10px] font-medium flex items-center justify-center rounded-full"
            >
              {itemCount}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </nav>
  );
}
