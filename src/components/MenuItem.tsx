'use client';

import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { MenuItem as MenuItemType } from '@/constants/menu';
import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';

interface MenuItemProps {
  item: MenuItemType;
  index: number;
}

export default function MenuItem({ item, index }: MenuItemProps) {
  const { setSelectedItem } = useCartStore();

  const handleAddClick = () => {
    setSelectedItem(item);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col justify-between p-6 md:p-8 border-b border-stone-200/60 hover:bg-stone-50 transition-all duration-700 overflow-hidden"
    >
      {/* Cinematic Reveal Background */}
      <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-[0.05] transition-opacity duration-1000 scale-110 group-hover:scale-100 transition-transform duration-1000">
        <Image
          src={`https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop`}
          alt=""
          fill
          className="object-cover grayscale"
        />
      </div>

      <div className="relative z-10 flex-1">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-serif font-light tracking-wide text-brand-dark group-hover:text-brand-red transition-colors duration-500">
            {item.name}
          </h3>
          <span className="text-lg font-light text-brand-dark/80 tabular-nums">
            Rp {(item.price || 0).toLocaleString('id-ID')}
          </span>
        </div>
        <p className="text-sm font-light text-brand-dark/50 leading-relaxed max-w-lg mb-6">
          {item.description}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-end">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddClick}
          className="flex items-center gap-2 px-6 py-2 border border-black/10 rounded-full text-xs font-light tracking-widest uppercase transition-all duration-300 hover:border-brand-red hover:bg-brand-red hover:text-white"
        >
          <Plus className="w-3 h-3 transition-transform duration-500 group-hover:rotate-90" />
          Tambah
        </motion.button>
      </div>
    </motion.div>
  );
}
