import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Plus, Minus, Trash2, CheckCircle2, Package, Zap, ShieldCheck, Truck } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  specs: string[];
}

interface CartItem extends Product {
  quantity: number;
}

const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Jinko Solar Tiger Neo 470W',
    description: 'N-Type Monocrystalline Bifacial module with HOT 2.0 technology for higher reliability.',
    price: 345.00,
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=800',
    category: 'Panels',
    specs: ['Efficiency: 22.02%', 'Bifaciality: 70±5%', 'Weight: 24.2kg', 'Warranty: 25 Years']
  },
  {
    id: 'p2',
    name: 'Victron MultiPlus-II 5kVA',
    description: 'Professional hybrid inverter/charger with ESS functionality and seamless power transfer.',
    price: 1380.00,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    category: 'Inverters',
    specs: ['Output: 5000VA / 4000W', 'Peak Power: 9000W', 'Max Efficiency: 95%', 'IP21 Rated']
  },
  {
    id: 'p3',
    name: 'K2 Systems Roof Mounting Kit',
    description: 'German-engineered mounting system for pitched tile roofs. High-grade aluminum.',
    price: 115.00,
    image: 'https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?auto=format&fit=crop&q=80&w=800',
    category: 'Hardware',
    specs: ['Material: Aluminum / Stainless', 'Wind Load: Up to 120mph', 'MCS Certified']
  },
  {
    id: 'p4',
    name: 'Tesla Powerwall 3 (13.5kWh)',
    description: 'Integrated battery system that stores solar energy for backup protection and self-consumption.',
    price: 8500.00,
    image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&q=80&w=800',
    category: 'Storage',
    specs: ['Usable Capacity: 13.5kWh', 'Power: 11.5kW Continuous', 'Scalable up to 4 units']
  },
  {
    id: 'p5',
    name: 'Fronius Smart Meter TS 65A-3',
    description: 'Bidirectional meter for optimizing self-consumption and recording the load curve.',
    price: 210.00,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800',
    category: 'Monitoring',
    specs: ['Nominal Voltage: 208-480V', 'Max Current: 65A', 'Interface: Modbus RTU']
  }
];

export const Store: React.FC<{ initialOpen?: boolean }> = ({ initialOpen = false }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(initialOpen);
  const [checkoutStep, setCheckoutStep] = useState<'shopping' | 'checkout' | 'success' | 'error'>('shopping');
  const [errorMessage, setErrorMessage] = useState('');

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate "Out of Stock" error
    setErrorMessage('Sorry, some items in your cart are currently out of stock due to high demand. Please try again later.');
    setCheckoutStep('error');
  };

  if (checkoutStep === 'success') {
    return (
      <div className="py-20 text-center space-y-6">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full mb-4"
        >
          <CheckCircle2 className="h-10 w-10" />
        </motion.div>
        <h2 className="text-3xl font-bold text-stone-900 dark:text-white">Order Confirmed!</h2>
        <p className="text-stone-600 dark:text-stone-400 max-w-md mx-auto">
          Thank you for your purchase. We\'ve sent a confirmation email to your registered address. Your solar equipment will be shipped within 2-3 business days.
        </p>
        <button 
          onClick={() => setCheckoutStep('shopping')}
          className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl font-bold transition-colors"
        >
          Back to Store
        </button>
      </div>
    );
  }

  if (checkoutStep === 'error') {
    return (
      <div className="py-20 text-center space-y-6">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-red-100 dark:bg-red-900/30 text-red-500 rounded-full mb-4"
        >
          <Package className="h-10 w-10" />
        </motion.div>
        <h2 className="text-3xl font-bold text-stone-900 dark:text-white">Out of Stock</h2>
        <p className="text-stone-600 dark:text-stone-400 max-w-md mx-auto">
          {errorMessage}
        </p>
        <button 
          onClick={() => setCheckoutStep('shopping')}
          className="bg-stone-900 dark:bg-white text-white dark:text-stone-900 px-8 py-3 rounded-xl font-bold transition-colors"
        >
          Back to Store
        </button>
      </div>
    );
  }

  return (
    <div className="py-12 space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold text-stone-900 dark:text-white mb-4">Solar Equipment Store</h1>
          <p className="text-lg text-stone-600 dark:text-stone-400">
            Premium components for your renewable energy transition. All items include a 5-year standard warranty.
          </p>
        </div>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all"
        >
          <ShoppingCart className="h-6 w-6 text-stone-700 dark:text-stone-300" />
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
              {cart.reduce((s, i) => s + i.quantity, 0)}
            </span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PRODUCTS.map((product) => (
          <motion.div
            key={product.id}
            layout
            className="bg-white dark:bg-stone-900 rounded-[2rem] border border-stone-100 dark:border-stone-800 overflow-hidden hover:shadow-lg transition-all flex flex-col"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 bg-white/90 dark:bg-stone-900/90 backdrop-blur-sm px-4 py-2 rounded-xl font-bold text-stone-900 dark:text-white">
                ${product.price.toLocaleString()}
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest mb-2">{product.category}</span>
              <h3 className="text-xl font-bold text-stone-900 dark:text-white mb-3">{product.name}</h3>
              <p className="text-stone-500 dark:text-stone-400 text-sm mb-6 leading-relaxed">{product.description}</p>
              
              <div className="space-y-2 mb-8">
                {product.specs.map((spec, i) => (
                  <div key={i} className="flex items-center text-xs text-stone-400 dark:text-stone-500">
                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-2" />
                    {spec}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 py-4 rounded-2xl font-bold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Plus className="h-5 w-5" />
                Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white dark:bg-stone-950 z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-stone-900 dark:text-white flex items-center gap-3">
                  <ShoppingCart className="h-6 w-6 text-amber-500" />
                  Your Cart
                </h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-stone-100 dark:hover:bg-stone-900 rounded-xl transition-colors"
                >
                  <Minus className="h-6 w-6 text-stone-400" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-8 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
                    <Package className="h-16 w-16" />
                    <p className="text-stone-500">Your cart is empty</p>
                  </div>
                ) : checkoutStep === 'checkout' ? (
                  <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="font-bold text-stone-900 dark:text-white">Shipping Details</h3>
                      <input required type="text" placeholder="Full Name" className="w-full bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500" />
                      <input required type="email" placeholder="Email Address" className="w-full bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500" />
                      <input required type="text" placeholder="Shipping Address" className="w-full bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                    <div className="space-y-4">
                      <h3 className="font-bold text-stone-900 dark:text-white">Payment</h3>
                      <div className="bg-stone-50 dark:bg-stone-900 p-4 rounded-xl border border-stone-200 dark:border-stone-800 flex items-center gap-3">
                        <ShieldCheck className="h-5 w-5 text-emerald-500" />
                        <span className="text-sm text-stone-600 dark:text-stone-400">Secure Checkout Enabled</span>
                      </div>
                      <input required type="text" placeholder="Card Number" className="w-full bg-stone-50 dark:bg-stone-900 border-stone-200 dark:border-stone-800 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-amber-500" />
                    </div>
                  </form>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex gap-4">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-20 h-20 rounded-2xl object-cover" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-grow">
                        <h4 className="font-bold text-stone-900 dark:text-white text-sm mb-1">{item.name}</h4>
                        <p className="text-amber-500 font-bold text-sm mb-3">${item.price.toLocaleString()}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center bg-stone-100 dark:bg-stone-900 rounded-lg p-1">
                            <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-white dark:hover:bg-stone-800 rounded transition-colors">
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-white dark:hover:bg-stone-800 rounded transition-colors">
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="text-stone-400 hover:text-red-500 transition-colors">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-8 bg-stone-50 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 space-y-4">
                <div className="flex justify-between items-center text-stone-500 dark:text-stone-400 text-sm">
                  <span>Subtotal</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center text-stone-500 dark:text-stone-400 text-sm">
                  <span>Shipping</span>
                  <span>FREE</span>
                </div>
                <div className="flex justify-between items-center text-xl font-bold text-stone-900 dark:text-white">
                  <span>Total</span>
                  <span>${cartTotal.toLocaleString()}</span>
                </div>
                
                {checkoutStep === 'checkout' ? (
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setCheckoutStep('shopping')}
                      className="flex-grow bg-stone-200 dark:bg-stone-800 text-stone-700 dark:text-stone-300 py-4 rounded-2xl font-bold"
                    >
                      Back
                    </button>
                    <button 
                      form="checkout-form"
                      type="submit"
                      className="flex-grow bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-amber-500/20"
                    >
                      Complete Order
                    </button>
                  </div>
                ) : (
                  <button 
                    disabled={cart.length === 0}
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold shadow-lg shadow-amber-500/20 transition-all"
                  >
                    Proceed to Checkout
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Trust Badges */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-12 border-t border-stone-100 dark:border-stone-800">
        <div className="flex items-center gap-3">
          <Truck className="h-5 w-5 text-amber-500" />
          <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Free Shipping</span>
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-amber-500" />
          <span className="text-sm font-medium text-stone-600 dark:text-stone-400">5-Year Warranty</span>
        </div>
        <div className="flex items-center gap-3">
          <Zap className="h-5 w-5 text-amber-500" />
          <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Tier 1 Quality</span>
        </div>
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-5 w-5 text-amber-500" />
          <span className="text-sm font-medium text-stone-600 dark:text-stone-400">Expert Support</span>
        </div>
      </div>
    </div>
  );
};
