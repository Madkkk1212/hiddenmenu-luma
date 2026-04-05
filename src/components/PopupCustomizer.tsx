'use client';

import { useState, useEffect } from 'react';
import { X, Plus, Minus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/useCartStore';
import { MENU_ITEMS, MenuItem } from '@/constants/menu';
import Image from 'next/image';

export default function PopupCustomizer() {
  const { selectedItem, setSelectedItem, addItem, setCartOpen } = useCartStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedToppings, setSelectedToppings] = useState<MenuItem[]>([]);
  const [selectedTambahan, setSelectedTambahan] = useState<MenuItem[]>([]);
  const [note, setNote] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);

  // Constants
  const toppings = MENU_ITEMS.filter((i) => i.category === 'Topping');
  const tambahan = MENU_ITEMS.filter((i) => i.category === 'Tambahan');

  // Calculate Price
  useEffect(() => {
    if (!selectedItem) return;
    const base = selectedItem.price;
    const tCost = selectedToppings.reduce((acc, t) => acc + t.price, 0);
    const aCost = selectedTambahan.reduce((acc, a) => acc + a.price, 0);
    setTotalPrice((base + tCost + aCost) * quantity);
  }, [selectedItem, selectedToppings, selectedTambahan, quantity]);

  // Reset state when item changes
  useEffect(() => {
    if (selectedItem) {
      setQuantity(1);
      setSelectedToppings([]);
      setSelectedTambahan([]);
      setNote('');
    }
  }, [selectedItem]);

  const toggleTopping = (t: MenuItem) => {
    setSelectedToppings((prev) => 
      prev.find((p) => p.id === t.id) 
        ? prev.filter((p) => p.id !== t.id) 
        : [...prev, t]
    );
  };

  const toggleTambahan = (a: MenuItem) => {
    setSelectedTambahan((prev) => 
      prev.find((p) => p.id === a.id) 
        ? prev.filter((p) => p.id !== a.id) 
        : [...prev, a]
    );
  };

  const handleAddToCart = () => {
    if (!selectedItem) return;
    const cartItem = {
      ...selectedItem,
      quantity,
      customizations: {
        topping: selectedToppings,
        tambahan: selectedTambahan,
        note,
      },
      totalPrice,
    };
    addItem(cartItem);
    setSelectedItem(null);
    setCartOpen(true);
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.5 } },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { 
        type: 'spring' as const, 
        stiffness: 100, 
        damping: 20,
        delay: 0.1 
      } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.95, 
      y: 20, 
      transition: { duration: 0.3 } 
    }
  };

  if (!selectedItem) return null;

  return (
    <AnimatePresence>
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={() => setSelectedItem(null)}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-2xl bg-white overflow-hidden rounded-3xl shadow-2xl flex flex-col md:flex-row max-h-[90vh]"
          >
            {/* Header / Image Area */}
            <div className="relative w-full md:w-5/12 h-64 md:h-auto bg-brand-dark">
              <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                className="absolute inset-0"
              >
                <Image
                  src={`https://loremflickr.com/800/800/food,${(selectedItem.imageKeyword || 'food').replace(/ /g, ',')}`}
                  alt={selectedItem.name}
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent" />
              </motion.div>
              <button 
                onClick={() => setSelectedItem(null)}
                className="md:hidden absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex flex-col p-6 md:p-8 overflow-y-auto no-scrollbar">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <motion.h2 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    transition={{ delay: 0.3 }}
                    className="text-2xl font-serif text-brand-dark mb-1"
                  >
                    {selectedItem.name}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0, x: -10 }} 
                    animate={{ opacity: 1, x: 0 }} 
                    transition={{ delay: 0.4 }}
                    className="text-xs font-light text-brand-dark/50 leading-relaxed uppercase tracking-widest"
                  >
                    {selectedItem.description}
                  </motion.p>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="hidden md:block p-2 hover:bg-black/5 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Customizations */}
              <div className="space-y-8 flex-1">
                {/* Toppings Section */}
                <div>
                  <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-dark/40 mb-4">Pilih Topping</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {toppings.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => toggleTopping(t)}
                        className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                          selectedToppings.find((p) => p.id === t.id) 
                            ? 'border-brand-red bg-brand-red/[0.03]' 
                            : 'border-black/5 hover:border-black/20'
                        }`}
                      >
                        <span className="text-sm font-light">{t.name}</span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-brand-dark/50">+Rp {(t.price || 0).toLocaleString('id-ID')}</span>
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                            selectedToppings.find((p) => p.id === t.id) ? 'bg-brand-red border-brand-red' : 'border-black/10'
                          }`}>
                            {selectedToppings.find((p) => p.id === t.id) && <Check className="w-3 h-3 text-white" />}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Additional Items Section */}
                <div>
                  <h4 className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-dark/40 mb-4">Tambahan Lain</h4>
                  <div className="flex flex-wrap gap-2">
                    {tambahan.map((a) => (
                      <button
                        key={a.id}
                        onClick={() => toggleTambahan(a)}
                        className={`px-4 py-2 rounded-full border text-xs font-light transition-all duration-300 ${
                          selectedTambahan.find((p) => p.id === a.id) 
                            ? 'border-brand-red bg-brand-red text-white' 
                            : 'border-black/5 hover:border-black/20 text-brand-dark/60'
                        }`}
                      >
                        {a.name} (+{a.price / 1000}k)
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-10 pt-6 border-t border-black/5">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4 bg-black/5 p-1 rounded-full">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-medium w-4 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-full transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-brand-dark/30">Total Harga</p>
                    <motion.p 
                      key={totalPrice}
                      initial={{ opacity: 0.5, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-2xl font-serif text-brand-red"
                    >
                      Rp {(totalPrice || 0).toLocaleString('id-ID')}
                    </motion.p>
                  </div>
                </div>
                
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-brand-dark hover:bg-brand-red text-white py-4 rounded-2xl text-xs font-light tracking-[0.3em] uppercase transition-all duration-500 transform hover:scale-[1.02]"
                >
                  Tambah Ke Keranjang
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
