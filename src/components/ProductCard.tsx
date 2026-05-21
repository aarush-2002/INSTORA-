import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (p: Product) => void;
  onClick?: (p: Product) => void;
}

export const ProductCard = ({ product, onAdd, onClick }: ProductCardProps) => (
  <div 
    onClick={() => onClick?.(product)}
    className="min-w-[160px] bg-white rounded-2xl p-3 shadow-sm border border-slate-100 flex flex-col relative cursor-pointer"
  >
    {product.discount && (
      <div className="absolute top-2 left-2 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10">
        {product.discount}
      </div>
    )}
    <div className="w-full aspect-square bg-slate-50 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
      <img src={product.image} alt={product.name} className="w-full h-full object-contain hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
    </div>
    <h4 className="font-semibold text-sm text-slate-800 line-clamp-2 min-h-[40px]">{product.name}</h4>
    <p className="text-xs text-slate-400 mt-1">{product.weight}</p>
    <div className="mt-3 flex items-center justify-between">
      <div>
        <span className="font-bold text-slate-900">${product.price.toFixed(2)}</span>
        {product.originalPrice && (
          <span className="text-[10px] text-slate-400 line-through ml-1">${product.originalPrice.toFixed(2)}</span>
        )}
      </div>
      <button 
        onClick={(e) => { e.stopPropagation(); onAdd(product); }}
        className="w-8 h-8 rounded-full bg-instora-green text-white flex items-center justify-center shadow-md active:scale-90 transition-transform"
      >
        <Plus size={18} />
      </button>
    </div>
  </div>
);
