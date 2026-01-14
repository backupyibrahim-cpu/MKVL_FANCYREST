
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-orange-200 transition-all hover:shadow-2xl hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.isPopular && (
          <span className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-tighter shadow-lg">
            Best Seller
          </span>
        )}
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
            <p className="text-sm text-slate-500 font-medium">{product.flavor}</p>
          </div>
          <span className="text-lg font-bold text-slate-900">${product.price}</span>
        </div>
        
        <div className="flex gap-4 mb-4 mt-4">
          <div className="text-center">
            <div className="text-sm font-black text-slate-900 leading-none">{product.protein}g</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">Protein</div>
          </div>
          <div className="w-px h-6 bg-slate-200 my-auto"></div>
          <div className="text-center">
            <div className="text-sm font-black text-slate-900 leading-none">{product.calories}</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">Calories</div>
          </div>
          <div className="w-px h-6 bg-slate-200 my-auto"></div>
          <div className="text-center">
            <div className="text-sm font-black text-slate-900 leading-none">2g</div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">Sugar</div>
          </div>
        </div>

        <p className="text-sm text-slate-600 line-clamp-2 mb-6">
          {product.description}
        </p>

        <button 
          onClick={() => onAddToCart(product)}
          className="w-full py-3 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-orange-600 transition-colors shadow-lg active:scale-95"
        >
          Add to Box
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
