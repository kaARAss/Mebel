import React, { useState } from 'react';
import { PageView } from '../types';
import { ShoppingBag, Menu, X, Sparkles } from 'lucide-react';

interface HeaderProps {
  activePage: PageView;
  setActivePage: (page: PageView) => void;
  savedCount: number;
  onOpenSavedDrawer: () => void;
  onOpenConsultationModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activePage,
  setActivePage,
  savedCount,
  onOpenSavedDrawer,
  onOpenConsultationModal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageView }[] = [
    { label: 'КОЛЛЕКЦИИ', page: 'collections' },
    { label: 'О НАС', page: 'about' },
    { label: 'НА ЗАКАЗ', page: 'wardrobe' },
    { label: 'КУХНИ', page: 'kitchens' },
    { label: 'КОНТАКТЫ', page: 'contacts' },
  ];

  const handleNavClick = (page: PageView) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-[#121214]/90 backdrop-blur-md border-b border-white/10 text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          id="logo-button"
          onClick={() => handleNavClick('home')}
          className="flex flex-col items-start text-left group cursor-pointer focus:outline-none"
        >
          <span className="text-xl md:text-2xl font-light tracking-[0.25em] text-white font-serif uppercase group-hover:text-stone-300 transition-colors">
            AESTHETICA
          </span>
          <span className="text-[9px] tracking-[0.35em] text-stone-400 font-sans uppercase -mt-1">
            Aurelian Form
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                id={`nav-${item.page}`}
                onClick={() => handleNavClick(item.page)}
                className={`text-xs tracking-[0.2em] font-medium uppercase transition-all duration-200 cursor-pointer py-1 relative ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-amber-200/80 animate-in fade-in duration-200" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="hidden lg:flex items-center space-x-6">
          <div className="flex items-center space-x-3 text-[11px] tracking-widest text-stone-400 border-r border-white/10 pr-5">
            <a
              href="#instagram"
              onClick={(e) => e.preventDefault()}
              className="hover:text-amber-200 transition-colors"
            >
              IG
            </a>
            <span>/</span>
            <a
              href="#pinterest"
              onClick={(e) => e.preventDefault()}
              className="hover:text-amber-200 transition-colors"
            >
              PT
            </a>
          </div>

          {/* Saved Items Bag */}
          <button
            id="open-bag-btn"
            onClick={onOpenSavedDrawer}
            className="relative p-2 text-stone-300 hover:text-white transition-colors cursor-pointer"
            title="В избранное"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          {/* Primary Action Button */}
          <button
            id="header-consultation-btn"
            onClick={onOpenConsultationModal}
            className="px-5 py-2.5 bg-stone-100 hover:bg-amber-100 text-stone-950 text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-200 flex items-center space-x-2 rounded-sm cursor-pointer hover:shadow-lg"
          >
            <Sparkles className="w-3.5 h-3.5 text-stone-900" />
            <span>ЗАПРОСИТЬ РАСЧЕТ</span>
          </button>
        </div>

        {/* Mobile Hamburger & Bag */}
        <div className="flex lg:hidden items-center space-x-4">
          <button
            id="mobile-bag-btn"
            onClick={onOpenSavedDrawer}
            className="relative p-2 text-stone-300 hover:text-white"
          >
            <ShoppingBag className="w-5 h-5" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-stone-300 hover:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden bg-[#18181b] border-b border-white/10 px-6 py-6 space-y-4 text-center">
          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => handleNavClick(item.page)}
              className={`block w-full py-2 text-sm tracking-widest uppercase ${
                activePage === item.page ? 'text-amber-200 font-semibold' : 'text-stone-300'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultationModal();
              }}
              className="w-full py-3 bg-stone-100 text-stone-950 text-xs font-semibold tracking-widest uppercase rounded-sm"
            >
              ЗАПРОСИТЬ РАСЧЕТ
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
