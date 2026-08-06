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
            <span className="text-2xl font-serif tracking-[0.2em] text-white uppercase block font-bold">
              МЕБЕЛЬ МИР
            </span>
            <p className="text-stone-400 text-xs font-light max-w-sm leading-relaxed">
              Фабрика премиальной корпусной и встроенной мебели по индивидуальным проектам. Производство и шоурум в Санкт-Петербурге.
            </p>
            <div className="text-xs text-amber-300/90 font-medium space-y-1 pt-1">
              <p>📍 г. Санкт-Петербург, ул. Химиков, 28</p>
              <p>📞 +7 (812) 345-67-89 | 📩 info@mebelmir-spb.ru</p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-bold block mb-2">
              НАВИГАЦИЯ
            </span>
            <ul className="space-y-2 text-xs font-light text-stone-300">
              <li>
                <button onClick={() => onNavigate('collections')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  КОЛЛЕКЦИИ И КАТАЛОГ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('kitchens')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  КУХНИ НА ЗАКАЗ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('wardrobe')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  ГАРДЕРОБНЫЕ И ШКАФЫ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  О ПРОИЗВОДСТВЕ «МЕБЕЛЬ МИР»
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contacts')} className="hover:text-amber-300 transition-colors cursor-pointer">
                  КОНТАКТЫ И СХЕМА ПРОЕЗДА
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Inquiry */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-bold block">
              ИНДИВИДУАЛЬНЫЙ РАСЧЕТ
            </span>
            <p className="text-stone-300 text-xs font-light leading-relaxed">
              Отправьте ваш эскиз или размеры помещения для бесплатных 3D-визуализации и расчета стоимости.
            </p>
            <button
              onClick={onOpenConsultation}
              className="btn-gold-shimmer px-6 py-3.5 text-stone-950 text-xs font-bold tracking-widest uppercase rounded-sm cursor-pointer shadow-lg"
            >
              РАССЧИТАТЬ СТОИМОСТЬ
            </button>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-stone-400 font-light space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} МЕБЕЛЬ МИР. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>

          <div className="flex items-center space-x-6 text-stone-300">
            <a href="https://wa.me/79990000000" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors font-medium">
              WHATSAPP
            </a>
            <a href="https://t.me/mebelmir" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors font-medium">
              TELEGRAM
            </a>
            <a href="https://vk.com/mebelmir" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors font-medium">
              ВКОНТАКТЕ
            </a>
            <span>/</span>
            <a href="https://yandex.ru/profile/1110715603" target="_blank" rel="noopener noreferrer" className="hover:text-amber-300 transition-colors font-medium">
              ЯНДЕКС.КАРТЫ
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
