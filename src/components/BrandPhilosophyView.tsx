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
      
      {/* Screen 3 Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-white/10 px-6 py-20">
        
        {/* Background Dark Architecture Photo */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
            alt="Aurelian Form Residence"
            className="w-full h-full object-cover filter brightness-[0.45] contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121214] via-[#121214]/50 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <p className="text-xs md:text-sm tracking-[0.35em] text-amber-200/90 font-medium uppercase">
            AURELIAN FORM
          </p>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif tracking-tight text-white leading-tight">
            Искусство Жизни.
          </h1>
          <p className="text-stone-300 text-base sm:text-xl font-light tracking-wide max-w-2xl mx-auto leading-relaxed">
            Индивидуальная мебель для необычных пространств. Архитектурная точность, бескомпромиссное качество и индивидуальное производство.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-see-collections-btn"
              onClick={() => onNavigate('collections')}
              className="px-8 py-4 bg-stone-100 hover:bg-amber-100 text-stone-950 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-200 rounded-xs cursor-pointer shadow-2xl"
            >
              Смотреть коллекции
            </button>
            <button
              id="hero-request-consultation-btn"
              onClick={onOpenConsultation}
              className="px-8 py-4 bg-stone-900/80 hover:bg-stone-800 text-stone-100 border border-white/20 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-200 rounded-xs cursor-pointer backdrop-blur-md"
            >
              Запросить расчет
            </button>
          </div>
        </div>
      </section>

      {/* Section "О БРЕНДЕ" matching Screen 3 */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10px] tracking-[0.3em] uppercase text-amber-200/90 font-medium">
              О БРЕНДЕ
            </p>
            <h2 className="text-3xl lg:text-4xl font-serif text-white leading-snug">
              Определяем искусство жизни через архитектурную точность и минималистичную душу.
            </h2>
            <p className="text-stone-400 text-sm leading-relaxed font-light pt-2">
              Мы создаем столярные изделия и мебельные объекты для частных вилл, резиденций и пентхаусов по всему миру. Каждый проект проходит стадию 3D-проектирования, инженерной подгонки и ручной сборки в наших итальянских мастерских.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-[#18181c] border border-white/10 p-6 rounded-sm space-y-3">
              <Compass className="w-6 h-6 text-amber-200 stroke-[1.5]" />
              <h3 className="text-lg font-serif text-white">Архитектура</h3>
              <p className="text-stone-400 text-xs font-light leading-relaxed">
                Полная интеграция мебельных фасадов в геометрию стен, потолков и проемов.
              </p>
            </div>

            <div className="bg-[#18181c] border border-white/10 p-6 rounded-sm space-y-3">
              <Layers className="w-6 h-6 text-amber-200 stroke-[1.5]" />
              <h3 className="text-lg font-serif text-white">Материалы</h3>
              <p className="text-stone-400 text-xs font-light leading-relaxed">
                Селективный американский орех, мрамор Calacatta, латунь и архитектурная сталь.
              </p>
            </div>

            <div className="bg-[#18181c] border border-white/10 p-6 rounded-sm space-y-3">
              <ShieldCheck className="w-6 h-6 text-amber-200 stroke-[1.5]" />
              <h3 className="text-lg font-serif text-white">Гарантия</h3>
              <p className="text-stone-400 text-xs font-light leading-relaxed">
                10 лет безупречной гарантии на фурнитуру, лаковые покрытия и бесшовные стыки.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Section "Наша философия" with Interactive Hotspots matching Screen 3 */}
      <section className="max-w-7xl mx-auto px-6 py-24 border-b border-white/10">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-amber-200/90 font-medium">
            ИНТЕРАКТИВНЫЕ МАТЕРИАЛЫ
          </p>
          <h2 className="text-3xl lg:text-4xl font-serif text-white">
            Наша философия материалов
          </h2>
          <p className="text-stone-400 text-xs tracking-wider uppercase">
            Нажмите на интерактивные точки на фото, чтобы исследовать фактуру
          </p>
        </div>

        {/* Hotspot Interactive Image Stage */}
        <div className="relative rounded-sm overflow-hidden border border-white/10 bg-stone-900 shadow-2xl aspect-[16/9]">
          <img
            src="https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=2000&q=85"
            alt="Interior Materials Hotspot Stage"
            className="w-full h-full object-cover filter brightness-90"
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
                <span className="relative flex h-5 w-5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isSelected ? 'bg-amber-300' : 'bg-white'
                  }`} />
                  <span className={`relative inline-flex rounded-full h-5 w-5 border-2 border-stone-950 items-center justify-center text-[9px] font-bold ${
                    isSelected ? 'bg-amber-300 text-stone-950' : 'bg-white text-stone-950'
                  }`}>
                    +
                  </span>
                </span>
              </button>
            );
          })}

          {/* Active Material Inspector Card Overlay */}
          <div className="absolute bottom-6 left-6 right-6 md:right-auto md:max-w-md bg-stone-950/90 backdrop-blur-md border border-white/20 p-6 rounded-sm shadow-2xl z-30 transition-all duration-300 animate-in fade-in">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] tracking-widest text-amber-200 uppercase font-semibold">
                {activeHotspot.materialType}
              </span>
              <span className="text-[10px] text-stone-400 font-mono uppercase">
                AESTHETICA SPEC
              </span>
            </div>
            <h3 className="text-xl font-serif text-white mb-2">{activeHotspot.title}</h3>
            <p className="text-stone-300 text-xs font-light leading-relaxed">
              {activeHotspot.description}
            </p>
          </div>
        </div>
      </section>

      {/* Parallax Image Quote Section matching Screen 3 */}
      <section className="relative py-32 bg-stone-950 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85"
            alt="Luxury Architecture Parallax"
            className="w-full h-full object-cover filter contrast-125"
          />
          <div className="absolute inset-0 bg-stone-950/70" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-6">
          <p className="text-[10px] tracking-[0.4em] uppercase text-amber-200/90 font-medium">
            ФИЛОСОФИЯ ПРОСТРАНСТВА
          </p>
          <blockquote className="text-2xl sm:text-4xl font-serif text-white leading-relaxed font-light italic">
            «Искусство жизни — Создание пространств, которые дышат роскошью и минималистичным совершенством.»
          </blockquote>
          <div className="pt-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 bg-stone-100 hover:bg-amber-100 text-stone-950 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-200 rounded-xs cursor-pointer shadow-xl"
            >
              Откройте видение
            </button>
          </div>
        </div>
      </section>

      {/* Section "Коллекции" Grid matching Screen 3 */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-amber-200/90 font-medium mb-1">
              КАТАЛОГ ИЗДЕЛИЙ
            </p>
            <h2 className="text-3xl lg:text-4xl font-serif text-white">
              Коллекции
            </h2>
          </div>
          <button
            onClick={() => onNavigate('collections')}
            className="text-xs tracking-widest text-stone-300 hover:text-amber-200 flex items-center space-x-2 transition-colors uppercase cursor-pointer"
          >
            <span>ВСЕ КОЛЛЕКЦИИ</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Kitchens */}
          <div
            onClick={() => onNavigate('kitchens')}
            className="group relative h-96 rounded-sm overflow-hidden border border-white/10 bg-stone-900 cursor-pointer shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
              alt="Кухни"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent opacity-90" />
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
              <div>
                <span className="text-[10px] tracking-widest text-amber-200 uppercase font-medium">01 / ARCHITECTURAL KITCHENS</span>
                <h3 className="text-3xl font-serif text-white mt-1">Кухни</h3>
                <p className="text-stone-300 text-xs mt-1 font-light">Острова из мрамора Calacatta и фасады из дымчатого дуба.</p>
              </div>
              <span className="p-3 bg-stone-100 text-stone-950 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Card 2: Wardrobes */}
          <div
            onClick={() => onNavigate('wardrobe')}
            className="group relative h-96 rounded-sm overflow-hidden border border-white/10 bg-stone-900 cursor-pointer shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
              alt="Гардеробные"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-transparent opacity-90" />
            <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
              <div>
                <span className="text-[10px] tracking-widest text-amber-200 uppercase font-medium">02 / BESPOKE WALK-IN SUITES</span>
                <h3 className="text-3xl font-serif text-white mt-1">Гардеробные</h3>
                <p className="text-stone-300 text-xs mt-1 font-light">Архитектурный подход к личному хранению.</p>
              </div>
              <span className="p-3 bg-stone-100 text-stone-950 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
