'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { ArrowLeft, CreditCard, Wallet, Truck, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('transfer');
  const subtotal = getSubtotal();

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to success page first
    // We will clear the cart in the success page's useEffect
    router.push('/success');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white">
        <h1 className="text-3xl font-serif text-brand-dark mb-4">Your cart is empty</h1>
        <Link href="/" className="text-sm font-light tracking-widest uppercase border-b border-brand-red pb-1">
          Return to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-brand-dark pb-20">
      {/* Header */}
      <header className="h-20 bg-white border-b border-black/5 flex items-center px-6 md:px-12">
        <Link href="/" className="flex items-center gap-2 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-light">Kembali</span>
        </Link>
      </header>

      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        {/* Left: Form */}
        <div className="lg:col-span-7 space-y-12">
          <section>
            <h2 className="text-3xl font-serif mb-8 text-brand-dark leading-tight">Detail Pengiriman</h2>
            <form onSubmit={handleOrder} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/30">Nama Lengkap</label>
                  <input required placeholder="Madison Ivy" className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-red focus:ring-0 outline-none transition-all duration-300 text-sm font-light" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/30">Nomor Telepon</label>
                  <input required placeholder="+62 812 3456 789" className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-red focus:ring-0 outline-none transition-all duration-300 text-sm font-light" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-dark/30">Alamat Lengkap</label>
                <textarea required rows={4} placeholder="Jalan Senopati Raya, No. 45, Kebayoran Baru, Jakarta Selatan..." className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 focus:border-brand-red focus:ring-0 outline-none transition-all duration-300 text-sm font-light resize-none" />
              </div>
              
              <div className="pt-8">
                <h2 className="text-2xl font-serif mb-8 text-brand-dark leading-tight">Metode Pembayaran</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { id: 'transfer', label: 'Bank Transfer', icon: CreditCard },
                    { id: 'wallet', label: 'E-Wallet', icon: Wallet },
                    { id: 'cod', label: 'Cash On Delivery', icon: Truck },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`relative p-6 rounded-2xl border transition-all duration-500 text-left ${
                        paymentMethod === method.id 
                          ? 'border-brand-red bg-brand-red/[0.03] shadow-lg' 
                          : 'border-black/5 bg-white hover:border-black/20'
                      }`}
                    >
                      <method.icon className={`w-6 h-6 mb-4 ${paymentMethod === method.id ? 'text-brand-red' : 'text-brand-dark/40'}`} />
                      <span className={`text-xs font-light tracking-wider uppercase ${paymentMethod === method.id ? 'text-brand-dark' : 'text-brand-dark/60'}`}>
                        {method.label}
                      </span>
                      {paymentMethod === method.id && (
                        <motion.div layoutId="paymentActive" className="absolute top-4 right-4 w-2 h-2 bg-brand-red rounded-full" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-12">
                <button
                  type="submit"
                  className="w-full bg-brand-dark hover:bg-brand-red text-white py-6 rounded-2xl flex items-center justify-center gap-4 transition-all duration-700 transform hover:scale-[1.01] shadow-xl group"
                >
                  <span className="text-[10px] uppercase tracking-[0.5em] font-light">Konfirmasi Pesanan</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </form>
          </section>
        </div>

        {/* Right: Summary */}
        <div className="lg:col-span-5">
          <div className="sticky top-12 space-y-8 bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-black/5">
            <h3 className="text-xl font-serif text-brand-dark pb-6 border-b border-black/5">Ringkasan Pesanan</h3>
            <div className="space-y-6 max-h-[30vh] overflow-y-auto pr-2 no-scrollbar">
              {items.map((item, i) => (
                <div key={i} className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <p className="text-xs font-medium text-brand-dark tracking-wide">{item.name} x{item.quantity}</p>
                    {item.customizations?.topping && item.customizations.topping.length > 0 && (
                      <p className="text-[10px] text-brand-dark/40 mt-1 uppercase tracking-widest">
                        {item.customizations.topping.map(t => t.name).join(', ')}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-light tabular-nums">Rp {item.totalPrice.toLocaleString('id-ID')}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-8 border-t border-black/5">
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-brand-dark/40">
                <span>Subtotal</span>
                <span className="tabular-nums">Rp {subtotal.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-brand-dark/40">
                <span>Delivery Fee</span>
                <span className="tabular-nums">Rp 15.000</span>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-brand-dark/40">
                <span>Service (5%)</span>
                <span className="tabular-nums">Rp {(subtotal * 0.05).toLocaleString('id-ID', { maximumFractionDigits: 0 })}</span>
              </div>
              <div className="flex justify-between items-end pt-4 border-t border-black/5">
                <span className="text-xs font-bold uppercase tracking-[0.2em]">Grand Total</span>
                <span className="text-3xl font-serif text-brand-red tabular-nums">
                  Rp {(subtotal + 15000 + (subtotal * 0.05)).toLocaleString('id-ID', { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
            
            <p className="text-[10px] text-center text-brand-dark/20 italic tracking-widest leading-relaxed">
              Order confirmation is final and cannot be cancelled once processed by our chefs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
