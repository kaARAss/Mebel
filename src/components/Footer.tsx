import React from 'react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsultation }) => {
  return (
    <footer id="main-footer" className="bg-[#0b0b0c] text-stone-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <span className="text-2xl font-serif tracking-[0.25em] text-white uppercase block">
              AESTHETICA
            </span>
            <p className="text-stone-400 text-xs font-light max-w-sm leading-relaxed">
              Архитектурная мебель и столярные решения индивидуального производства для эксклюзивных интерьеров.
            </p>
            <p className="text-[10px] tracking-widest text-stone-500 uppercase pt-2">
              МОСКВА — ДУБАЙ — МИЛАН
            </p>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-amber-200 font-semibold block mb-2">
              НАВИГАЦИЯ
            </span>
            <ul className="space-y-2 text-xs font-light text-stone-400">
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-white transition-colors cursor-pointer">
                  КОЛЛЕКЦИИ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('kitchens')} className="hover:text-white transition-colors cursor-pointer">
                  КУХНИ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('wardrobe')} className="hover:text-white transition-colors cursor-pointer">
                  ГАРДЕРОБНЫЕ НА ЗАКАЗ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">
                  О ФИЛОСОФИИ AURELIAN FORM
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contacts')} className="hover:text-white transition-colors cursor-pointer">
                  КОНТАКТЫ И ШОУРУМЫ
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Inquiry */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-amber-200 font-semibold block">
              ИНДИВИДУАЛЬНЫЙ РАСЧЕТ
            </span>
            <p className="text-stone-400 text-xs font-light leading-relaxed">
              Отправьте ваш дизайн-проект или размеры помещения для подготовки смета-расчета.
            </p>
            <button
              onClick={onOpenConsultation}
              className="px-6 py-3 bg-stone-100 hover:bg-amber-100 text-stone-950 text-xs font-medium tracking-widest uppercase transition-colors rounded-xs cursor-pointer shadow-lg"
            >
              ОФОРМИТЬ ЗАЯВКУ
            </button>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar matching Screenshot reference */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-500 font-light space-y-4 sm:space-y-0">
          <p>© 2026 МЕБЕЛЬ AESTHETICA. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>

          <div className="flex items-center space-x-6 text-stone-400">
            <a href="#instagram" onClick={(e) => e.preventDefault()} className="hover:text-amber-200 transition-colors">
              INSTAGRAM
            </a>
            <a href="#pinterest" onClick={(e) => e.preventDefault()} className="hover:text-amber-200 transition-colors">
              PINTEREST
            </a>
            <a href="#linkedin" onClick={(e) => e.preventDefault()} className="hover:text-amber-200 transition-colors">
              LINKEDIN
            </a>
            <span>/</span>
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="hover:text-amber-200 transition-colors">
              КОНФИДЕНЦИАЛЬНОСТЬ
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
