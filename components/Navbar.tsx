
import React, { useState } from 'react';
import { Page } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onNavigate, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Shop All', page: 'products' },
    { label: 'Bundles', page: 'bundles' },
    { label: 'Contact', page: 'contact' }
  ];

  const handleNavigate = (page: Page) => {
    onNavigate(page);
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Left: Logo */}
            <button 
              onClick={() => handleNavigate('home')}
              className="flex items-center gap-2 hover:opacity-80 transition shrink-0"
            >
              <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center shadow-lg shadow-slate-200">
                <span className="text-white font-black text-lg">FF</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-slate-900 font-display">FUELFLOW</span>
            </button>

            {/* Center: Desktop Navigation (Hidden on Mobile/Tablet) */}
            <div className="hidden lg:flex items-center bg-slate-100 p-1.5 rounded-2xl gap-1">
              {links.map(link => (
                <button
                  key={link.page}
                  onClick={() => onNavigate(link.page)}
                  className={`px-5 py-2 text-sm font-bold rounded-xl transition-all duration-300 whitespace-nowrap ${
                    currentPage === link.page 
                      ? 'bg-white text-orange-600 shadow-sm' 
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right: Actions & Hamburger */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0">
              <button 
                onClick={onOpenCart}
                className="relative p-2.5 bg-slate-50 text-slate-600 hover:text-orange-600 rounded-xl transition-all border border-slate-100 hover:border-orange-100"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full border-2 border-white">
                    {cartCount}
                  </span>
                )}
              </button>

              <button 
                onClick={() => handleNavigate('bundles')}
                className="hidden lg:block bg-orange-600 text-white px-6 py-2.5 rounded-xl text-sm font-black hover:bg-orange-700 transition-all shadow-lg shadow-orange-100 active:scale-95 uppercase"
              >
                SUBSCRIBE
              </button>

              {/* Hamburger Button (Only on Mobile/Tablet) */}
              <button 
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden group flex flex-col gap-1.5 p-2 transition-all hover:bg-slate-50 rounded-xl"
                aria-label="Open Menu"
              >
                <span className="w-6 h-0.5 bg-slate-900 group-hover:bg-orange-600 transition-colors"></span>
                <span className="w-6 h-0.5 bg-slate-900 group-hover:bg-orange-600 transition-colors"></span>
                <span className="w-6 h-0.5 bg-slate-900 group-hover:bg-orange-600 transition-colors"></span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-Screen Navigation Overlay (Shared for Mobile/Tablet) */}
      <div 
        className={`fixed inset-0 z-[100] bg-slate-950 transition-all duration-500 flex flex-col lg:hidden ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex justify-between items-center h-20 px-4 sm:px-6 lg:px-8 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
              <span className="text-slate-900 font-black text-lg">FF</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white font-display">FUELFLOW</span>
          </div>
          <button 
            onClick={() => setIsMenuOpen(false)}
            className="p-3 text-white hover:text-orange-500 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-center items-center p-8 space-y-8">
          {links.map((link, idx) => (
            <button
              key={link.page}
              onClick={() => handleNavigate(link.page)}
              className={`text-4xl sm:text-6xl font-display font-bold transition-all duration-300 transform hover:scale-110 ${
                currentPage === link.page 
                  ? 'text-orange-500' 
                  : 'text-white hover:text-orange-500'
              } ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              {link.label.toUpperCase()}
            </button>
          ))}
          <button 
            onClick={() => handleNavigate('bundles')}
            className="mt-8 px-10 py-4 bg-orange-600 text-white rounded-2xl text-xl font-black shadow-2xl hover:bg-orange-700 transition"
          >
            SUBSCRIBE & SAVE 15%
          </button>
        </div>

        <div className="p-12 border-t border-white/10 flex flex-col items-center gap-6">
          <p className="text-slate-500 text-sm font-bold tracking-widest uppercase">Performance Redefined</p>
          <div className="flex gap-8">
            {['Instagram', 'Twitter', 'TikTok'].map(s => (
              <a key={s} href="#" className="text-white hover:text-orange-500 font-bold transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
