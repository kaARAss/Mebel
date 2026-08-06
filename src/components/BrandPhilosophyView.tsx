import React, { useState } from 'react';
import { PageView } from '../types';
import { PHILOSOPHY_HOTSPOTS } from '../data/mockData';
import { Sparkles, ArrowRight, Layers, Compass, ShieldCheck } from 'lucide-react';

interface BrandPhilosophyViewProps {
  onNavigate: (page: PageView) => void;
  onOpenConsultation: () => void;
}

export const BrandPhilosophyView: React.FC<BrandPhilosophyViewProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>('hotspot-walnut');

  const activeHotspot = PHILOSOPHY_HOTSPOTS.find((h) => h.id === activeHotspotId) || PHILOSOPHY_HOTSPOTS[0];

  return (
    <div id="brand-philosophy-view" className="bg-[#121214] text-stone-100 min-h-screen">
      
      {/* Screen 3 Hero Section with Animations */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden border-b border-white/10 px-6 py-20">
        
        {/* Background Dark Architecture Photo with Smooth Zoom */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="Мебель Мир Интерьер"
            className="w-full h-full object-cover filter brightness-[0.4] contrast-125 transition-transform duration-[10000ms] ease-out scale-105 hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-[#121214]/60 to-transparent" />
        </div>

        {/* Hero Content with staggered Animations */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 backdrop-blur-md animate-fade-in-up">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="text-xs tracking-[0.3em] text-amber-200 font-semibold uppercase">
              МЕБЕЛЬ МИР • САНКТ-ПЕТЕРБУРГ & МОСКВА
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight text-white leading-tight animate-fade-in-up-delay-1">
            Искусство Изысканной Мебели.
          </h1>

          <p className="text-stone-300 text-base sm:text-xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed animate-fade-in-up-delay-2">
            Производство премиальной авторской мебели на заказ. Архитектурная точность, редкий шпон ореха, мрамор и бескомпромиссное качество сборки.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-5 animate-fade-in-up-delay-2">
            <button
              id="hero-see-collections-btn"
              onClick={() => onNavigate('collections')}
              className="btn-gold-shimmer px-9 py-4 text-stone-950 text-xs font-bold tracking-[0.2em] uppercase rounded-sm cursor-pointer shadow-2xl flex items-center space-x-3"
            >
              <span>СМОТРЕТЬ КОЛЛЕКЦИИ</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              id="hero-request-consultation-btn"
              onClick={onOpenConsultation}
              className="btn-outline-gold px-9 py-4 text-amber-100 text-xs font-semibold tracking-[0.2em] uppercase rounded-sm cursor-pointer flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>РАССЧИТАТЬ С ИИ</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section "О БРЕНДЕ" with animated cards */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4 animate-fade-in-up">
            <p className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-semibold">
              ФАБРИКА И АТЕЛЬЕ «МЕБЕЛЬ МИР»
            </p>
            <h2 className="text-3xl lg:text-4xl font-serif text-white leading-snug">
              Архитектурная точность, минимализм и внимание к каждой детали.
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed font-light pt-2">
              Производственный комплекс «Мебель Мир» расположен в Санкт-Петербурге по адресу <b>ул. Химиков, 28</b>. Мы создаем индивидуальные кухни, гардеробные и стеновые панели из натурального шпона и калиброванного камня с 10-летней гарантией.
            </p>
            <div className="pt-3">
              <span className="text-xs text-amber-200/90 font-mono tracking-wider">
                📍 СПб, ул. Химиков, 28 • Прием по записи
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[#18181c]/90 border border-amber-400/20 hover:border-amber-400/50 p-6 rounded-md space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10">
              <Compass className="w-7 h-7 text-amber-300 stroke-[1.5]" />
              <h3 className="text-lg font-serif text-white">Инженерия</h3>
              <p className="text-stone-400 text-xs font-light leading-relaxed">
                Интеграция кухонных и гардеробных фасадов в геометрию стен с точностью до миллиметра.
              </p>
            </div>

            <div className="bg-[#18181c]/90 border border-amber-400/20 hover:border-amber-400/50 p-6 rounded-md space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10">
              <Layers className="w-7 h-7 text-amber-300 stroke-[1.5]" />
              <h3 className="text-lg font-serif text-white">Материалы</h3>
              <p className="text-stone-400 text-xs font-light leading-relaxed">
                Селективный американский орех, итальянский мрамор Calacatta и австрийская фурнитура Blum.
              </p>
            </div>

            <div className="bg-[#18181c]/90 border border-amber-400/20 hover:border-amber-400/50 p-6 rounded-md space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-500/10">
              <ShieldCheck className="w-7 h-7 text-amber-300 stroke-[1.5]" />
              <h3 className="text-lg font-serif text-white">Гарантия</h3>
              <p className="text-stone-400 text-xs font-light leading-relaxed">
                10 лет официальной гарантии на механизмы, фурнитуру и лаковые покрытия.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Section "Интерактивные Материалы" */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-white/10">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-semibold">
            ИНТЕРАКТИВНЫЕ ФАКТУРЫ
          </p>
          <h2 className="text-3xl lg:text-4xl font-serif text-white">
            Материалы «Мебель Мир»
          </h2>
          <p className="text-stone-400 text-xs tracking-wider uppercase">
            Нажмите на интерактивные точки на фото, чтобы изучить элементы
          </p>
        </div>

        {/* Hotspot Interactive Image Stage with zoom container */}
        <div className="relative rounded-md overflow-hidden border border-amber-400/20 bg-stone-900 shadow-2xl aspect-[16/9] img-zoom-container">
          <img
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=2000&q=85"
            alt="Качество материалов Мебель Мир"
            className="w-full h-full object-cover filter brightness-95"
          />

          {/* Hotspot Pins */}
          {PHILOSOPHY_HOTSPOTS.map((hotspot) => {
            const isSelected = hotspot.id === activeHotspotId;
            return (
              <button
                key={hotspot.id}
                onClick={() => setActiveHotspotId(hotspot.id)}
                style={{ top: `${hotspot.yPercent}%`, left: `${hotspot.xPercent}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full cursor-pointer transition-all duration-300 group z-20 ${
                  isSelected ? 'scale-125' : 'hover:scale-110'
                }`}
                title={hotspot.title}
              >
                <span className="relative flex h-6 w-6">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-80 ${
                    isSelected ? 'bg-amber-400' : 'bg-white'
                  }`} />
                  <span className={`relative inline-flex rounded-full h-6 w-6 border-2 border-stone-950 items-center justify-center text-[10px] font-bold ${
                    isSelected ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-400/50' : 'bg-white text-stone-950'
                  }`}>
                    +
                  </span>
                </span>
              </button>
            );
          })}

          {/* Active Material Inspector Card Overlay */}
          <div className="absolute bottom-6 left-6 right-6 md:right-auto md:max-w-md bg-stone-950/90 backdrop-blur-md border border-amber-400/30 p-6 rounded-md shadow-2xl z-30 transition-all duration-300 animate-fade-in-up">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] tracking-widest text-amber-300 uppercase font-semibold">
                {activeHotspot.materialType}
              </span>
              <span className="text-[10px] text-stone-400 font-mono uppercase">
                СПЕЦИФИКАЦИЯ МЕБЕЛЬ МИР
              </span>
            </div>
            <h3 className="text-xl font-serif text-white mb-2">{activeHotspot.title}</h3>
            <p className="text-stone-300 text-xs font-light leading-relaxed">
              {activeHotspot.description}
            </p>
          </div>
        </div>
      </section>

      {/* Parallax Image Quote Section */}
      <section className="relative py-32 bg-stone-950 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40 img-zoom-container">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85"
            alt="Роскошный интерьер Мебель Мир"
            className="w-full h-full object-cover filter contrast-125"
          />
          <div className="absolute inset-0 bg-stone-950/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <p className="text-[10px] tracking-[0.4em] uppercase text-amber-300 font-semibold">
            ФИЛОСОФИЯ МЕБЕЛЬ МИР
          </p>
          <blockquote className="text-2xl sm:text-4xl font-serif text-white leading-relaxed font-light italic">
            «Каждый предмет мебели — это диалог между человеком, пространством и природными фактурами.»
          </blockquote>
          <div className="pt-4">
            <button
              onClick={onOpenConsultation}
              className="btn-gold-shimmer px-9 py-4 text-stone-950 text-xs font-bold tracking-[0.2em] uppercase rounded-sm cursor-pointer shadow-2xl inline-flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-stone-950" />
              <span>РАССЧИТАТЬ ВАШ ПРОЕКТ</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section "Коллекции" Grid with animated hover cards */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-semibold mb-1">
              КАТАЛОГ МЕБЕЛИ
            </p>
            <h2 className="text-3xl lg:text-4xl font-serif text-white">
              Популярные направления «Мебель Мир»
            </h2>
          </div>
          <button
            onClick={() => onNavigate('collections')}
            className="text-xs tracking-widest text-amber-200 hover:text-white flex items-center space-x-2 transition-colors uppercase cursor-pointer group"
          >
            <span>ВСЕ КОЛЛЕКЦИИ</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Kitchens */}
          <div
            onClick={() => onNavigate('kitchens')}
            className="group relative h-96 rounded-md overflow-hidden border border-amber-400/20 bg-stone-900 cursor-pointer shadow-2xl transition-all duration-500 hover:border-amber-400/60"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
              alt="Кухни Мебель Мир"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 filter brightness-90 group-hover:brightness-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent opacity-90" />
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
              <div>
                <span className="text-[10px] tracking-widest text-amber-300 uppercase font-semibold">01 / КУХНИ НА ЗАКАЗ</span>
                <h3 className="text-3xl font-serif text-white mt-1">Премиальные Кухни</h3>
                <p className="text-stone-300 text-xs mt-1 font-light">Острова из мрамора Calacatta и фасады из дымчатого дуба.</p>
              </div>
              <span className="p-3.5 bg-amber-400 text-stone-950 rounded-full transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-amber-400/40">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>
          </div>

          {/* Card 2: Wardrobes */}
          <div
            onClick={() => onNavigate('wardrobe')}
            className="group relative h-96 rounded-md overflow-hidden border border-amber-400/20 bg-stone-900 cursor-pointer shadow-2xl transition-all duration-500 hover:border-amber-400/60"
          >
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
              alt="Гардеробные Мебель Мир"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 filter brightness-90 group-hover:brightness-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent opacity-90" />
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
              <div>
                <span className="text-[10px] tracking-widest text-amber-300 uppercase font-semibold">02 / ГАРДЕРОБНЫЕ СИСТЕМЫ</span>
                <h3 className="text-3xl font-serif text-white mt-1">Гардеробные Комнаты</h3>
                <p className="text-stone-300 text-xs mt-1 font-light">Архитектурный подход к личному хранению с подсветкой.</p>
              </div>
              <span className="p-3.5 bg-amber-400 text-stone-950 rounded-full transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-amber-400/40">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
