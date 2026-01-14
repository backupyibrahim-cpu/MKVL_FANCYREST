
import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import { Product } from '../types';

interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ onAddToCart }) => {
  const [filter, setFilter] = useState('all');

  const filteredProducts = filter === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.benefits.some(b => b.toLowerCase().includes(filter)));

  const filters = [
    { label: 'All Bars', id: 'all' },
    { label: 'High Protein', id: 'protein' },
    { label: 'Gluten Free', id: 'gluten' },
    { label: 'Low Carb', id: 'low carb' }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-bold text-slate-900 mb-6">THE PERFORMANCE SHOP</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Explore our full line of bio-engineered nutrition. Every bar is crafted for specific athletic demands.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                filter === f.id ? 'bg-orange-600 text-white shadow-lg' : 'bg-white text-slate-500 border border-slate-200 hover:border-orange-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:gap-8">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
