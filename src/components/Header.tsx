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
          <span className="text-xl md:text-2xl font-bold tracking-[0.15em] text-white font-serif uppercase group-hover:text-amber-200 transition-colors">
            МЕБЕЛЬ МИР
          </span>
          <span className="text-[9px] tracking-[0.3em] text-amber-200/80 font-sans uppercase -mt-1 font-medium">
            Архитектурное Ателье СПб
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
                    ? 'text-amber-200 font-semibold'
                    : 'text-stone-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-400 animate-in fade-in duration-200 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side Actions with Social Icons */}
        <div className="hidden lg:flex items-center space-x-5">
          {/* Social Icons Bar: WhatsApp, Telegram, VK, Instagram */}
          <div className="flex items-center space-x-3 text-stone-400 border-r border-white/10 pr-5">
            {/* Telegram */}
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 hover:text-amber-200 hover:scale-110 transition-all text-stone-300"
              title="Telegram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/>
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/78123802828"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 hover:text-emerald-400 hover:scale-110 transition-all text-stone-300"
              title="WhatsApp"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.81 9.81 0 0012.04 2zm5.82 14.12c-.25.7-.86 1.28-1.59 1.5-.47.14-1.08.26-3.14-.59-2.63-1.08-4.32-3.76-4.45-3.94-.13-.18-1.07-1.42-1.07-2.72 0-1.29.68-1.93.92-2.18.25-.25.54-.31.72-.31.18 0 .36 0 .52.01.17.01.4.01.58.42.21.49.72 1.75.78 1.88.06.13.1.28.01.45-.09.18-.14.28-.27.43-.13.15-.28.33-.4.44-.13.13-.27.27-.12.53.15.26.68 1.12 1.46 1.82.99.88 1.83 1.16 2.09 1.29.26.13.41.11.56-.06.15-.17.65-.75.82-1.01.17-.26.35-.22.58-.13.23.09 1.48.7 1.73.82.25.13.42.19.48.29.06.11.06.63-.19 1.33z"/>
              </svg>
            </a>

            {/* VK */}
            <a
              href="https://vk.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 hover:text-sky-400 hover:scale-110 transition-all text-stone-300"
              title="ВКонтакте"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M15.07 2H8.93C4.55 2 2 4.55 2 8.93v6.14C2 19.45 4.55 22 8.93 22h6.14c4.38 0 6.93-2.55 6.93-6.93V8.93C22 4.55 19.45 2 15.07 2zm3.32 12.83h-1.34c-.53 0-.69-.42-1.64-1.38-1.12-1.11-1.61-1.25-1.89-1.25-.39 0-.5.11-.5 0.65v1.44c0 .35-.11.54-1.04.54-1.54 0-3.25-.93-4.46-2.67-1.83-2.58-2.33-4.52-2.33-4.91 0-.21.08-.41.5-.41h1.34c.38 0 .52.17.67.57.73 2.11 1.95 3.96 2.45 3.96.19 0 .28-.09.28-.58V8.65c-.06-.94-.55-1.02-.55-1.36 0-.16.14-.33.36-.33h2.11c.3 0 .42.16.42.52v2.81c0 .3.13.42.22.42.19 0 .35-.12.71-.48 1.11-1.25 1.9-3.19 1.9-3.19.1-.21.27-.41.65-.41h1.34c.4 0 .52.21.43.52-.18.78-1.82 3.12-1.82 3.12-.15.24-.21.36 0 .64.15.2.66.65 1.01 1.06 0.64.75 1.13 1.38 1.26 1.82.13.43-.08.66-.48.66z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 hover:text-pink-400 hover:scale-110 transition-all text-stone-300"
              title="Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
          </div>

          {/* Saved Items Bag */}
          <button
            id="open-bag-btn"
            onClick={onOpenSavedDrawer}
            className="relative p-2.5 text-stone-300 hover:text-amber-200 transition-all cursor-pointer hover:scale-105"
            title="В избранное"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-stone-950 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                {savedCount}
              </span>
            )}
          </button>

          {/* Primary Action Button */}
          <button
            id="header-consultation-btn"
            onClick={onOpenConsultationModal}
            className="btn-gold-shimmer px-5 py-2.5 text-stone-950 text-[11px] font-bold tracking-[0.18em] uppercase flex items-center space-x-2 rounded-sm cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-stone-950" />
            <span>РАССЧИТАТЬ С ИИ</span>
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
