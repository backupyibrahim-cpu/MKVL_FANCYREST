
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">FF</span>
              </div>
              <span className="text-xl font-bold tracking-tight font-display">FUELFLOW</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-8 leading-relaxed">
              Obsessively engineered for athletes, dreamers, and doers. We believe clean nutrition should never compromise on taste.
            </p>
            <div className="flex gap-4">
              {['Twitter', 'Instagram', 'TikTok'].map(platform => (
                <a key={platform} href="#" className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition">
                  <span className="sr-only">{platform}</span>
                  <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Shop</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-orange-500">Bestsellers</a></li>
              <li><a href="#" className="hover:text-orange-500">The Variety Pack</a></li>
              <li><a href="#" className="hover:text-orange-500">Subscribe & Save</a></li>
              <li><a href="#" className="hover:text-orange-500">Gift Cards</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><a href="#" className="hover:text-orange-500">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-orange-500">Returns & Refunds</a></li>
              <li><a href="#" className="hover:text-orange-500">Track Order</a></li>
              <li><a href="#" className="hover:text-orange-500">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© 2024 FuelFlow Protein Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
