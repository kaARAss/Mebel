import React from 'react';
import { Product } from '../types';
import { X, Trash2, ArrowUpRight, ShoppingBag } from 'lucide-react';

interface SavedDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProducts: Product[];
  onRemoveItem: (id: string) => void;
  onRequestAllQuote: () => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  isOpen,
  onClose,
  savedProducts,
  onRemoveItem,
  onRequestAllQuote,
}) => {
  if (!isOpen) return null;

  const totalEstimate = savedProducts.reduce((sum, item) => sum + item.startingPriceUsd, 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="bg-[#18181c] border-l border-white/10 w-full max-w-md h-full flex flex-col justify-between p-6 sm:p-8 animate-in slide-in-from-right duration-300">
        
        {/* Drawer Header */}
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-amber-200" />
              <h2 className="text-lg font-serif text-white">В Избранном ({savedProducts.length})</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto pr-1">
            {savedProducts.length === 0 ? (
              <div className="py-16 text-center text-stone-400 text-xs font-light">
                <p>Ваша коллекция пока пуста.</p>
                <p className="mt-1 text-stone-500">Нажмите «В ИЗБРАННОЕ» на любых кухнях или гардеробных.</p>
              </div>
            ) : (
              savedProducts.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#121214] border border-white/10 p-3.5 rounded-xs flex items-center justify-between gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded-xs shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs font-serif text-white truncate">{item.title}</h3>
                    <p className="text-[10px] text-stone-400 font-light truncate">{item.subtitle}</p>
                    <span className="text-xs text-amber-200 font-medium mt-1 block">
                      От ${item.startingPriceUsd.toLocaleString()}
                    </span>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 text-stone-500 hover:text-red-400 transition-colors cursor-pointer"
                    title="Удалить"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Drawer Footer */}
        {savedProducts.length > 0 && (
          <div className="pt-6 border-t border-white/10 space-y-4">
            <div className="flex items-baseline justify-between text-xs">
              <span className="text-stone-400 uppercase tracking-widest">Ориентировочная сумма</span>
              <span className="text-xl font-serif text-amber-200 font-medium">
                От ${totalEstimate.toLocaleString()}
              </span>
            </div>

            <button
              onClick={() => {
                onClose();
                onRequestAllQuote();
              }}
              className="w-full py-4 bg-stone-100 hover:bg-amber-100 text-stone-950 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-200 flex items-center justify-center space-x-2 rounded-xs cursor-pointer shadow-xl"
            >
              <span>РАССЧИТАТЬ С ИНЖЕНЕРОМ</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
