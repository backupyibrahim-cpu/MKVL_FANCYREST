
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import AIAssistant from './components/AIAssistant';
import Cart from './components/Cart';
import Footer from './components/Footer';
import ProductsPage from './components/ProductsPage';
import BundlesPage from './components/BundlesPage';
import ContactPage from './components/ContactPage';
import { PRODUCTS, TESTIMONIALS } from './constants';
import { Product, CartItem, Page } from './types';

const App: React.FC = () => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'products':
        return <ProductsPage onAddToCart={addToCart} />;
      case 'bundles':
        return <BundlesPage onAddBundle={() => {}} />;
      case 'contact':
        return <ContactPage />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            
            {/* Social Proof */}
            <section className="py-12 bg-white border-b overflow-hidden whitespace-nowrap">
              <div className="flex animate-marquee space-x-12 px-4">
                {['FEATURED IN FORBES', 'VOGUE RECOMMENDS', 'MENS HEALTH FAVORITE', 'RUNNERS WORLD GOLD'].map(text => (
                  <span key={text} className="text-sm font-black text-slate-200 tracking-[0.3em]">{text}</span>
                ))}
                {['FEATURED IN FORBES', 'VOGUE RECOMMENDS', 'MENS HEALTH FAVORITE', 'RUNNERS WORLD GOLD'].map(text => (
                  <span key={text + '2'} className="text-sm font-black text-slate-200 tracking-[0.3em]">{text}</span>
                ))}
              </div>
            </section>

            {/* Featured Product Grid */}
            <section id="products" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                <div className="max-w-xl">
                  <h2 className="text-4xl font-display font-bold text-slate-900 mb-4 uppercase tracking-tight">ENGINEERED FLAVORS</h2>
                  <p className="text-slate-600">Our scientists spent 18 months perfecting the texture. No more dry, chalky slabs. Just pure performance pleasure.</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => navigateTo('products')}
                    className="px-6 py-2 bg-slate-900 text-white rounded-full text-xs font-bold hover:bg-orange-600 transition"
                  >
                    Shop All
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:gap-8">
                {PRODUCTS.slice(0, 4).map(product => (
                  <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                ))}
              </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-slate-900 text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                  {[
                    { title: 'Clean Inputs', desc: 'No GMOs, no artificial sweeteners, no junk. Just premium fuel.', icon: '🌱' },
                    { title: 'Bioavailable', desc: 'Engineered for maximum absorption to fuel muscle recovery faster.', icon: '⚡' },
                    { title: 'Gut Friendly', desc: 'Infused with prebiotic fiber for easy digestion during activity.', icon: '💪' }
                  ].map((feat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-5xl mb-6">{feat.icon}</div>
                      <h3 className="text-xl font-bold mb-4 font-display uppercase tracking-widest">{feat.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <AIAssistant onAddRecommended={addToCart} />

            {/* Testimonials */}
            <section className="py-24 max-w-7xl mx-auto px-4">
              <h2 className="text-center text-3xl font-display font-bold text-slate-900 mb-16 uppercase tracking-widest">WHAT THE PROS SAY</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {TESTIMONIALS.map(t => (
                  <div key={t.id} className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                    <div className="flex gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-orange-500">★</span>
                      ))}
                    </div>
                    <p className="text-slate-700 font-medium mb-6 italic leading-relaxed">"{t.text}"</p>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                      <div>
                        <div className="font-bold text-slate-900 text-sm">{t.name}</div>
                        <div className="text-xs text-slate-500 uppercase tracking-tighter">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen selection:bg-orange-200 selection:text-orange-900">
      <Navbar 
        currentPage={currentPage}
        cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onNavigate={navigateTo}
      />
      
      <main className="animate-in fade-in duration-700">
        {renderPage()}

        {/* Universal Newsletter / CTA */}
        <section className="py-24 bg-orange-600">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 uppercase tracking-tight">READY TO LEVEL UP?</h2>
            <p className="text-orange-100 text-lg mb-12">Join our newsletter for 15% off your first order and weekly performance tips.</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-6 py-4 rounded-full text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-orange-400"
              />
              <button className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold hover:bg-slate-800 transition shadow-xl">
                GET THE CODE
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems} 
        onRemove={removeFromCart} 
        onUpdateQty={updateQuantity}
      />

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
          width: fit-content;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default App;
