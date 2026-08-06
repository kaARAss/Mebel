import React, { useState } from 'react';
import { ArrowUpRight, Sparkles, Check, Eye } from 'lucide-react';

interface WardrobesViewProps {
  onOpenConsultation: (prefills?: { material?: string; hardware?: string; lighting?: string }) => void;
  onBookmarkItem: (item: any) => void;
  isBookmarked: boolean;
}

const MATERIAL_OPTIONS = [
  { id: 'walnut', name: 'Темный ореховый шпон', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85', priceModifier: 0 },
  { id: 'smoked-oak', name: 'Дымчатый черный дуб', image: 'https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=1600&q=85', priceModifier: 2000 },
  { id: 'ebony', name: 'Эбеновое дерево Макассар', image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=85', priceModifier: 5000 },
];

const HARDWARE_OPTIONS = [
  'Матовая графитовая латунь',
  'Шлифованная античная бронза',
  'Анодированный титановый сплав',
];

const LIGHTING_OPTIONS = [
  'Встроенный теплый LED (2700K)',
  'Нейтральный архитектурный свет (3000K)',
  'Скрытый контурный профиль',
];

const CONFIG_OPTIONS = [
  'Модульная / На заказ',
  'Островной гарнитур с кожей',
  'Галерейная угловая резиденция',
];

export const WardrobesView: React.FC<WardrobesViewProps> = ({
  onOpenConsultation,
  onBookmarkItem,
  isBookmarked,
}) => {
  const [selectedMaterialIndex, setSelectedMaterialIndex] = useState(0);
  const [selectedHardwareIndex, setSelectedHardwareIndex] = useState(0);
  const [selectedLightingIndex, setSelectedLightingIndex] = useState(0);
  const [selectedConfigIndex, setSelectedConfigIndex] = useState(0);
  const [activeZoomImage, setActiveZoomImage] = useState<string | null>(null);

  const activeMaterial = MATERIAL_OPTIONS[selectedMaterialIndex];
  const calculatedPriceRub = 1800000 + (activeMaterial.priceModifier * 80);

  const handleRequestQuote = () => {
    onOpenConsultation({
      material: activeMaterial.name,
      hardware: HARDWARE_OPTIONS[selectedHardwareIndex],
      lighting: LIGHTING_OPTIONS[selectedLightingIndex],
    });
  };

  const currentProductItem = {
    id: 'wardrobe-bespoke-main',
    title: 'Гардеробная «Мебель Мир»',
    subtitle: activeMaterial.name,
    category: 'wardrobe',
    startingPriceRub: calculatedPriceRub,
    image: activeMaterial.image,
    description: 'Архитектурная гардеробная система из натурального шпона с интегрированной LED подсветкой и скрытой латунной фурнитурой.',
  };

  return (
    <div id="wardrobes-view" className="bg-[#121214] text-stone-100 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top Hero Layout matching Reference Screen 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Main Visual Image Left */}
          <div className="lg:col-span-7 relative group">
            <div className="overflow-hidden rounded-md border border-amber-400/20 shadow-2xl relative bg-stone-900 aspect-[4/3] lg:aspect-[16/11]">
              <img
                src={activeMaterial.image}
                alt="Гардеробная Мебель Мир"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-xs tracking-widest text-stone-300">
                <span className="bg-stone-950/80 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-sm uppercase font-semibold text-amber-300">
                  МЕБЕЛЬ МИР BESPOKE WARDROBE
                </span>
                <button
                  onClick={() => setActiveZoomImage(activeMaterial.image)}
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md px-3 py-1.5 text-white flex items-center space-x-1.5 rounded-sm transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Увеличить</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Product Overview Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Eyebrow & Title */}
            <div className="animate-fade-in-up">
              <p className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-semibold mb-2">
                ФАБРИКА «МЕБЕЛЬ МИР» — САНКТ-ПЕТЕРБУРГ
              </p>
              <h1 className="text-4xl lg:text-5xl font-serif tracking-tight text-white">
                Гардеробные системы
              </h1>
            </div>

            {/* Paragraph */}
            <p className="text-stone-300 text-sm md:text-base leading-relaxed font-light">
              Архитектурный подход к личному хранению. Проектируем и изготавливаем под ключ гардеробные комнатные комплексы из элитных пород дерева, с интегрированной подсветкой и итальянскими направляющими.
            </p>

            {/* Badges / Interactive Selector Buttons Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              
              {/* Material Pill */}
              <div className="bg-[#1c1c20] border border-white/10 p-3.5 rounded-sm flex flex-col justify-between hover:border-amber-400/40 transition-colors">
                <span className="text-[10px] tracking-widest text-stone-400 uppercase font-bold">
                  МАТЕРИАЛ:
                </span>
                <select
                  value={selectedMaterialIndex}
                  onChange={(e) => setSelectedMaterialIndex(Number(e.target.value))}
                  className="bg-transparent text-xs font-medium text-amber-200 cursor-pointer focus:outline-none mt-1 py-0.5"
                >
                  {MATERIAL_OPTIONS.map((mat, idx) => (
                    <option key={mat.id} value={idx} className="bg-stone-900 text-white">
                      {mat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Hardware Pill */}
              <div className="bg-[#1c1c20] border border-white/10 p-3.5 rounded-sm flex flex-col justify-between hover:border-amber-400/40 transition-colors">
                <span className="text-[10px] tracking-widest text-stone-400 uppercase font-bold">
                  ФУРНИТУРА:
                </span>
                <select
                  value={selectedHardwareIndex}
                  onChange={(e) => setSelectedHardwareIndex(Number(e.target.value))}
                  className="bg-transparent text-xs font-medium text-amber-200 cursor-pointer focus:outline-none mt-1 py-0.5"
                >
                  {HARDWARE_OPTIONS.map((hw, idx) => (
                    <option key={idx} value={idx} className="bg-stone-900 text-white">
                      {hw}
                    </option>
                  ))}
                </select>
              </div>

              {/* Lighting Pill */}
              <div className="bg-[#1c1c20] border border-white/10 p-3.5 rounded-sm flex flex-col justify-between hover:border-amber-400/40 transition-colors">
                <span className="text-[10px] tracking-widest text-stone-400 uppercase font-bold">
                  ОСВЕЩЕНИЕ:
                </span>
                <select
                  value={selectedLightingIndex}
                  onChange={(e) => setSelectedLightingIndex(Number(e.target.value))}
                  className="bg-transparent text-xs font-medium text-amber-200 cursor-pointer focus:outline-none mt-1 py-0.5"
                >
                  {LIGHTING_OPTIONS.map((lt, idx) => (
                    <option key={idx} value={idx} className="bg-stone-900 text-white">
                      {lt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Config Pill */}
              <div className="bg-[#1c1c20] border border-white/10 p-3.5 rounded-sm flex flex-col justify-between hover:border-amber-400/40 transition-colors">
                <span className="text-[10px] tracking-widest text-stone-400 uppercase font-bold">
                  КОНФИГУРАЦИЯ:
                </span>
                <select
                  value={selectedConfigIndex}
                  onChange={(e) => setSelectedConfigIndex(Number(e.target.value))}
                  className="bg-transparent text-xs font-medium text-amber-200 cursor-pointer focus:outline-none mt-1 py-0.5"
                >
                  {CONFIG_OPTIONS.map((cfg, idx) => (
                    <option key={idx} value={idx} className="bg-stone-900 text-white">
                      {cfg}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Actions: Request Quote & Save Bookmark */}
            <div className="pt-4 space-y-3">
              <div className="flex items-center space-x-3">
                <button
                  id="request-quote-main-btn"
                  onClick={handleRequestQuote}
                  className="flex-1 btn-gold-shimmer py-4 text-stone-950 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-200 flex items-center justify-center space-x-2 rounded-sm cursor-pointer shadow-xl"
                >
                  <span>ЗАПРОСИТЬ РАСЧЕТ ГАРДЕРОБНОЙ</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  id="bookmark-wardrobe-btn"
                  onClick={() => onBookmarkItem(currentProductItem)}
                  className={`p-4 border border-white/20 rounded-sm transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                      : 'bg-stone-900 hover:bg-stone-800 text-stone-300'
                  }`}
                  title={isBookmarked ? 'В избранном' : 'Добавить в избранное'}
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>

              <p className="text-stone-400 text-xs font-light text-center lg:text-left">
                Ориентировочно от <span className="text-amber-300 font-bold">{calculatedPriceRub.toLocaleString('ru-RU')} ₽</span>. Точный расчет формируется после выезда замерщика.
              </p>
            </div>

          </div>

        </div>

        {/* Section: Craftsmanship & Details ("Детали и мастерство") */}
        <div className="mt-24 pt-16 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-semibold mb-1">
                КАЧЕСТВО ФАБРИКИ «МЕБЕЛЬ МИР»
              </p>
              <h2 className="text-3xl lg:text-4xl font-serif text-white">
                Детали и мастерство
              </h2>
            </div>
            <p className="text-stone-300 text-xs tracking-widest max-w-md uppercase">
              Каждое сопряжение шпона и ручки фрезеруется с высокой точностью на фабрике в Санкт-Петербурге.
            </p>
          </div>

          {/* Bento Grid layout matching reference */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Bento 1: Large Vertical Architecture Photo */}
            <div
              onClick={() => setActiveZoomImage('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85')}
              className="md:col-span-1 group relative overflow-hidden rounded-sm border border-white/10 bg-stone-900 cursor-pointer h-96 md:h-[480px]"
            >
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85"
                alt="Walk-in Closet Corridor"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-widest text-amber-200/80 uppercase">01 / ГЕОМЕТРИЯ</span>
                <h3 className="text-lg font-serif text-white mt-1">Архитектурный коридор хранения</h3>
              </div>
            </div>

            {/* Bento 2: Brass Handle Close Up */}
            <div
              onClick={() => setActiveZoomImage('https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=1600&q=85')}
              className="group relative overflow-hidden rounded-sm border border-white/10 bg-stone-900 cursor-pointer h-96 md:h-[480px]"
            >
              <img
                src="https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=1600&q=85"
                alt="Brass Handle Close up"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-widest text-amber-200/80 uppercase">02 / ТАКТИЛЬНОСТЬ</span>
                <h3 className="text-lg font-serif text-white mt-1">Графитовая матовая латунь</h3>
              </div>
            </div>

            {/* Bento 3: Integrated LED & Glass Shelves */}
            <div
              onClick={() => setActiveZoomImage('https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=85')}
              className="group relative overflow-hidden rounded-sm border border-white/10 bg-stone-900 cursor-pointer h-96 md:h-[480px]"
            >
              <img
                src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=85"
                alt="Integrated Lighting"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[10px] tracking-widest text-amber-200/80 uppercase">03 / СВЕТ И СТЕКЛО</span>
                <h3 className="text-lg font-serif text-white mt-1">Теплый свет 2700K в пазу</h3>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Image Zoom Lightbox Modal */}
      {activeZoomImage && (
        <div
          onClick={() => setActiveZoomImage(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-6 cursor-zoom-out"
        >
          <div className="relative max-w-5xl w-full max-h-[90vh]">
            <img
              src={activeZoomImage}
              alt="Деталь AESTHETICA"
              className="w-full h-full object-contain rounded-sm border border-white/20 shadow-2xl"
            />
            <button
              onClick={() => setActiveZoomImage(null)}
              className="absolute -top-12 right-0 text-white hover:text-amber-200 text-xs tracking-widest uppercase cursor-pointer"
            >
              [ЗАКРЫТЬ]
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
