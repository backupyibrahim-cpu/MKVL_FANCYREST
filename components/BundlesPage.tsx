
import React from 'react';
import { BUNDLES } from '../constants';
import { Bundle } from '../types';

interface BundlesPageProps {
  onAddBundle: (bundle: Bundle) => void;
}

const BundlesPage: React.FC<BundlesPageProps> = ({ onAddBundle }) => {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Bundle Hero */}
      <div className="bg-slate-950 text-white py-24 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-8xl font-display font-bold mb-6">BULK UP, <span className="text-orange-500">SAVE UP</span></h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">More fuel for less. Subscribe to any bundle and get an extra 15% off for life.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {BUNDLES.map(bundle => (
            <div key={bundle.id} className="relative group bg-white rounded-[2rem] overflow-hidden border border-slate-200 hover:border-orange-200 transition-all hover:shadow-2xl">
              {bundle.tag && (
                <div className="absolute top-6 right-6 z-10 bg-orange-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-xl">
                  {bundle.tag}
                </div>
              )}
              
              <div className="aspect-[4/3] overflow-hidden">
                <img 
                  src={bundle.image} 
                  alt={bundle.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-8">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-1">{bundle.name}</h3>
                    <p className="text-slate-500 text-sm">{bundle.itemCount} Units Included</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-green-600 block uppercase mb-1">{bundle.savings}</span>
                    <span className="text-3xl font-display font-bold text-slate-900">${bundle.price}</span>
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-8">
                  {bundle.description}
                </p>

                <div className="space-y-4">
                  <button 
                    onClick={() => alert('Bundle feature coming soon!')}
                    className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-orange-600 transition flex items-center justify-center gap-2"
                  >
                    Build This Bundle
                  </button>
                  <button className="w-full py-4 border-2 border-slate-100 text-slate-500 rounded-2xl font-bold hover:bg-slate-50 transition text-sm">
                    Subscribe & Save 15%
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subscription Benefit Grid */}
        <div className="mt-32 p-12 bg-white rounded-[3rem] border border-slate-100 shadow-sm text-center">
          <h2 className="text-4xl font-display font-bold text-slate-900 mb-16">WHY SUBSCRIBE?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: 'Save Big', val: '15% Off Always', icon: '💰' },
              { label: 'No Strings', val: 'Cancel Anytime', icon: '✂️' },
              { label: 'Free Shipping', val: 'Priority Delivery', icon: '🚚' },
              { label: 'Early Access', val: 'Exclusive Drops', icon: '🚀' }
            ].map(item => (
              <div key={item.label}>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="font-bold text-slate-900">{item.label}</h4>
                <p className="text-sm text-slate-500">{item.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BundlesPage;
