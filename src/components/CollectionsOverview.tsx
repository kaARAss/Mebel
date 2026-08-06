import React, { useState } from 'react';
import { Product, PageView } from '../types';
import { PRODUCTS } from '../data/mockData';
import { ArrowUpRight, Heart } from 'lucide-react';

interface CollectionsOverviewProps {
  onNavigate: (page: PageView) => void;
  onSelectProduct: (product: Product) => void;
  onBookmarkProduct: (product: Product) => void;
  bookmarkedIds: string[];
  onOpenConsultation: (prefills?: any) => void;
}

export const CollectionsOverview: React.FC<CollectionsOverviewProps> = ({
  onNavigate,
  onSelectProduct,
  onBookmarkProduct,
  bookmarkedIds,
  onOpenConsultation,
}) => {
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeCategoryFilter === 'all') return true;
    return p.category === activeCategoryFilter;
  });

  return (
    <div id="collections-overview-view" className="bg-[#121214] text-stone-100 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Banner */}
        <div className="max-w-3xl space-y-4 mb-12 animate-fade-in-up">
          <p className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-semibold">
            ФАБРИКА ПРЕМИАЛЬНОЙ МЕБЕЛИ В САНКТ-ПЕТЕРБУРГЕ
          </p>
          <h1 className="text-4xl lg:text-6xl font-serif tracking-tight text-white">
            Каталог коллекций «Мебель Мир»
          </h1>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed font-light">
            Исследуйте полный ассортимент встроенной и корпусной мебели Мебель Мир: от кухонных гарнитуров премиум-класса до авторских гардеробных и мебели для гостиных.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center space-x-2 md:space-x-4 border-b border-white/10 pb-4 mb-12 overflow-x-auto no-scrollbar">
          {[
            { id: 'all', label: 'ВСЕ ИЗДЕЛИЯ' },
            { id: 'kitchen', label: 'КУХНИ' },
            { id: 'wardrobe', label: 'ГАРДЕРОБНЫЕ' },
            { id: 'living', label: 'ГОСТИНЫЕ' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryFilter(cat.id)}
              className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase font-bold rounded-sm transition-all duration-200 cursor-pointer ${
                activeCategoryFilter === cat.id
                  ? 'bg-amber-400 text-stone-950 shadow-md shadow-amber-400/20'
                  : 'text-stone-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const isBookmarked = bookmarkedIds.includes(product.id);

            return (
              <div
                key={product.id}
                className="bg-[#18181c] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between group hover:border-amber-200/40 transition-all duration-300 shadow-xl"
              >
                {/* Image */}
                <div
                  onClick={() => onSelectProduct(product)}
                  className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-stone-900"
                >
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookmarkProduct(product);
                    }}
                    className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md border transition-colors cursor-pointer ${
                      isBookmarked
                        ? 'bg-amber-500 text-stone-950 border-amber-400'
                        : 'bg-stone-950/60 text-stone-300 border-white/20 hover:text-white hover:border-white'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>

                  <div className="absolute bottom-4 left-4">
                    <span className="text-[10px] tracking-widest uppercase bg-stone-950/80 border border-white/10 px-2.5 py-1 text-stone-300 rounded-xs backdrop-blur-md">
                      {product.subtitle}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-serif text-white group-hover:text-amber-200 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-stone-400 text-xs mt-2 line-clamp-2 font-light leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] tracking-widest text-stone-400 uppercase block">Стоимость</span>
                      <span className="text-sm font-semibold text-amber-300">
                        От {((product as any).startingPriceRub || product.startingPriceUsd || 0).toLocaleString('ru-RU')} ₽
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="px-3.5 py-2 text-[11px] font-bold tracking-widest uppercase text-amber-200 border border-amber-400/30 hover:border-amber-400 hover:bg-amber-400 hover:text-stone-950 rounded-sm transition-all cursor-pointer"
                      >
                        ПОДРОБНЕЕ
                      </button>

                      <button
                        onClick={() => onOpenConsultation({ category: product.category, materialPreferences: product.specifications.materials })}
                        className="p-2 btn-gold-shimmer text-stone-950 rounded-sm cursor-pointer shadow-md"
                        title="Рассчитать стоимость"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
