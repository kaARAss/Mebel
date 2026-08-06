import React, { useState } from 'react';
import { Product } from '../types';
import { X, Check, ArrowUpRight, ShieldCheck, Clock, Layers } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onBookmark: (product: Product) => void;
  isBookmarked: boolean;
  onRequestQuote: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onBookmark,
  isBookmarked,
  onRequestQuote,
}) => {
  if (!product) return null;

  const [activeImageIndex, setActiveImageIndex] = useState(0);

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#18181c] border border-white/10 w-full max-w-4xl rounded-sm shadow-2xl relative overflow-hidden my-auto animate-in fade-in zoom-in-95">
        
        {/* Header Bar */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div>
            <span className="text-[10px] tracking-widest text-amber-200 uppercase font-medium block">
              {product.category.toUpperCase()} SPECIFICATION
            </span>
            <h2 className="text-2xl font-serif text-white">{product.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 max-h-[80vh] overflow-y-auto">
          
          {/* Gallery Left */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-white/10 bg-stone-900">
              <img
                src={product.gallery[activeImageIndex] || product.image}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Navigation */}
            {product.gallery.length > 1 && (
              <div className="flex space-x-3 overflow-x-auto pb-2">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-20 aspect-square rounded-xs overflow-hidden border cursor-pointer transition-all ${
                      activeImageIndex === idx ? 'border-amber-200 scale-105' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Specifications Right */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <p className="text-stone-300 text-xs leading-relaxed font-light">
                {product.description}
              </p>

              <div className="space-y-3 pt-2">
                <div className="bg-[#121214] p-3 rounded-xs border border-white/5 space-y-1">
                  <div className="flex items-center space-x-2 text-stone-400 text-[10px] tracking-widest uppercase">
                    <Layers className="w-3.5 h-3.5 text-amber-200" />
                    <span>Материалы</span>
                  </div>
                  <p className="text-xs text-stone-200 font-medium">{product.specifications.materials}</p>
                </div>

                <div className="bg-[#121214] p-3 rounded-xs border border-white/5 space-y-1">
                  <div className="flex items-center space-x-2 text-stone-400 text-[10px] tracking-widest uppercase">
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-200" />
                    <span>Фурнитура</span>
                  </div>
                  <p className="text-xs text-stone-200 font-medium">{product.specifications.hardware}</p>
                </div>

                <div className="bg-[#121214] p-3 rounded-xs border border-white/5 space-y-1">
                  <div className="flex items-center space-x-2 text-stone-400 text-[10px] tracking-widest uppercase">
                    <Clock className="w-3.5 h-3.5 text-amber-200" />
                    <span>Срок изготовления</span>
                  </div>
                  <p className="text-xs text-stone-200 font-medium">{product.specifications.productionTime}</p>
                </div>
              </div>
            </div>

            {/* Price & CTA */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] tracking-widest text-stone-400 uppercase">Ориентировочно от</span>
                <span className="text-2xl font-serif text-amber-300 font-bold">
                  {((product as any).startingPriceRub || product.startingPriceUsd || 0).toLocaleString('ru-RU')} ₽
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => {
                    onClose();
                    onRequestQuote(product);
                  }}
                  className="flex-1 btn-gold-shimmer py-3.5 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm cursor-pointer flex items-center justify-center space-x-1.5 shadow-lg"
                >
                  <span>ЗАПРОСИТЬ РАСЧЕТ В «МЕБЕЛЬ МИР»</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onBookmark(product)}
                  className={`p-3.5 border rounded-xs transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-amber-500/20 text-amber-200 border-amber-500'
                      : 'border-white/20 text-stone-300 hover:text-white'
                  }`}
                  title={isBookmarked ? 'В избранном' : 'В избранное'}
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
