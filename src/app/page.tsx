'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import CategoryTabs from '@/components/CategoryTabs';
import MenuItem from '@/components/MenuItem';
import PopupCustomizer from '@/components/PopupCustomizer';
import CartDrawer from '@/components/CartDrawer';
import { MENU_ITEMS } from '@/constants/menu';

const CATEGORIES = ['Makanan', 'Minuman', 'Topping', 'Tambahan'];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('Makanan');

  const filteredItems = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 md:px-12 max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-red mb-4 block">
            The Art of Gastronomy
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-light text-brand-dark leading-[1.1] mb-8">
            Curated flavors, <br />
            <span className="italic opacity-60">crafted for you.</span>
          </h1>
          <p className="text-sm font-light text-brand-dark/40 max-w-sm leading-relaxed tracking-wide">
            Welcome to LUMA. A sanctuary of taste where every ingredient tells a story of heritage and refinement.
          </p>
        </motion.div>
      </section>

      <CategoryTabs 
        categories={CATEGORIES} 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />

      {/* Menu Grid */}
      <section className="max-w-screen-xl mx-auto px-6 md:px-12 py-12 pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-x-12"
          >
            {filteredItems.map((item, index) => (
              <MenuItem key={item.id} item={item} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-sm font-light text-brand-dark/30 tracking-widest uppercase">
              No items discovered in this category yet.
            </p>
          </div>
        )}
      </section>

      {/* Persistence / Popups */}
      <PopupCustomizer />
      <CartDrawer />
      
      {/* Footer Decoration */}
      <footer className="py-20 border-t border-black/5 bg-black/[0.01]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 flex flex-col items-center">
          <div className="w-10 h-[1px] bg-brand-red/30 mb-8" />
          <h2 className="text-sm font-serif italic text-brand-dark/40 tracking-widest">
            Handcrafted with passion for the refined palate.
          </h2>
          <p className="text-[10px] uppercase tracking-[0.5em] text-brand-dark/20 mt-4">
            &copy; 2024 LUMA CULINARY GROUP
          </p>
        </div>
      </footer>
    </main>
  );
}
