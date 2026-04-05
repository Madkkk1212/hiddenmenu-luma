'use client';

import { motion } from 'framer-motion';
import { useRef, useEffect } from 'react';

interface CategoryTabsProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: any) => void;
}

export default function CategoryTabs({ categories, activeCategory, onCategoryChange }: CategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Smooth scroll to active tab on mobile
  useEffect(() => {
    const activeElement = document.getElementById(`tab-${activeCategory}`);
    if (activeElement && scrollRef.current) {
      const scrollPosition = activeElement.offsetLeft - (scrollRef.current.offsetWidth / 2) + (activeElement.offsetWidth / 2);
      scrollRef.current.scrollTo({ left: scrollPosition, behavior: 'smooth' });
    }
  }, [activeCategory]);

  return (
    <div className="sticky top-20 z-40 bg-white/60 backdrop-blur-md border-b border-black/5">
      <div 
        ref={scrollRef}
        className="max-w-screen-xl mx-auto flex items-center gap-8 px-6 md:px-12 overflow-x-auto no-scrollbar py-4"
      >
        {categories.map((category) => (
          <button
            key={category}
            id={`tab-${category}`}
            onClick={() => onCategoryChange(category)}
            className="relative whitespace-nowrap py-2 text-sm font-light tracking-widest uppercase transition-colors duration-300"
            style={{ color: activeCategory === category ? '#111111' : '#A0A0A0' }}
          >
            {category}
            {activeCategory === category && (
              <motion.div
                layoutId="activeTab"
                className="absolute -bottom-1 left-0 right-0 h-[1px] bg-brand-red"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
