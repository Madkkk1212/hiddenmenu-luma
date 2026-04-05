'use client';

import { motion } from 'framer-motion';
import { ChefHat, CheckCircle2, Home, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/useCartStore';

export default function SuccessPage() {
  const [orderId, setOrderId] = useState('');

  const { clearCart } = useCartStore();

  useEffect(() => {
    // Generate a luxury-style order ID
    const date = new Date();
    const id = `LM-${date.getFullYear()}${(date.getMonth() + 1).toString().padStart(2, '0')}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`;
    setOrderId(id);
    
    // Clear the cart once the success page is reached
    clearCart();
  }, [clearCart]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        staggerChildren: 0.2,
        duration: 2 
      } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { 
        type: 'spring' as const, 
        stiffness: 100, 
        damping: 15 
      } 
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center space-y-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-md w-full"
      >
        <motion.div variants={itemVariants} className="relative mb-12 flex justify-center">
          <div className="absolute inset-0 bg-brand-red/10 blur-[60px] rounded-full" />
          <div className="relative w-24 h-24 bg-white border border-brand-red/20 shadow-2xl rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-brand-red" strokeWidth={1} />
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-4 mb-16">
          <h1 className="text-4xl font-serif text-brand-dark leading-snug">
            Pesanan Anda <br /> <span className="italic opacity-60">sedang disiapkan.</span>
          </h1>
          <p className="text-sm font-light text-brand-dark/40 tracking-widest leading-relaxed">
            Terima kasih telah memilih LUMA. Para koki kami akan segera memproses bahan terbaik untuk hidangan istimewa Anda.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="bg-black/[0.02] border border-black/5 p-8 rounded-[2.5rem] mb-12">
          <div className="flex flex-col items-center space-y-4">
            <p className="text-[10px] font-bold tracking-[0.5em] uppercase text-brand-dark/30">Order Reference</p>
            <p className="text-2xl font-serif text-brand-dark tracking-wider">{orderId || 'LM-202404-XYZ789'}</p>
            <div className="flex items-center gap-2 pt-4">
              <span className="w-1.5 h-1.5 bg-brand-red rounded-full animate-pulse" />
              <p className="text-[10px] text-brand-dark/50 tracking-[0.2em] font-medium uppercase italic">Preparing in progress</p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col md:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full md:w-auto px-10 py-5 bg-brand-dark hover:bg-brand-red text-white rounded-2xl flex items-center justify-center gap-3 transition-all duration-700 transform hover:scale-[1.05] shadow-xl group"
          >
            <Home className="w-4 h-4" />
            <span className="text-[10px] font-light tracking-[0.4em] uppercase">Beranda</span>
          </Link>
          <button
            className="w-full md:w-auto px-10 py-5 bg-transparent border border-black/5 hover:bg-black/5 text-brand-dark rounded-2xl flex items-center justify-center gap-3 transition-all duration-700 transform hover:scale-[1.05] group"
          >
            <Share2 className="w-4 h-4" />
            <span className="text-[10px] font-light tracking-[0.4em] uppercase">Bagikan</span>
          </button>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="mt-24 pt-12 border-t border-black/5 flex flex-col items-center gap-4"
        >
          <ChefHat className="w-8 h-8 text-brand-dark/20" strokeWidth={1} />
          <p className="text-[10px] uppercase tracking-[0.4em] text-brand-dark/20">The LUMA Gastronomy Standard</p>
        </motion.div>
      </motion.div>

      {/* Background Ambience */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red/3 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-gold/3 blur-[120px] rounded-full" />
      </div>
    </div>
  );
}
