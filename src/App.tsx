import React, { useState } from 'react';
import { PageView, Product } from './types';
import { PRODUCTS } from './data/mockData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { WardrobesView } from './components/WardrobesView';
import { KitchensView } from './components/KitchensView';
import { BrandPhilosophyView } from './components/BrandPhilosophyView';
import { CollectionsOverview } from './components/CollectionsOverview';
import { ContactsView } from './components/ContactsView';
import { ConsultationModal } from './components/ConsultationModal';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SavedDrawer } from './components/SavedDrawer';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [savedProductIds, setSavedProductIds] = useState<string[]>(['ethereal-marble-island']);
  
  // Modals state
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [consultationPrefills, setConsultationPrefills] = useState<any>(undefined);
  
  const [selectedProductDetail, setSelectedProductDetail] = useState<Product | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  const savedProducts = PRODUCTS.filter((p) => savedProductIds.includes(p.id));

  const handleToggleBookmark = (product: Product) => {
    if (savedProductIds.includes(product.id)) {
      setSavedProductIds((prev) => prev.filter((id) => id !== product.id));
    } else {
      setSavedProductIds((prev) => [...prev, product.id]);
    }
  };

  const handleOpenConsultation = (prefills?: any) => {
    setConsultationPrefills(prefills);
    setConsultationModalOpen(true);
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#121214] text-stone-100 flex flex-col font-sans selection:bg-amber-200 selection:text-stone-950">
      
      {/* Navigation Header */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        savedCount={savedProducts.length}
        onOpenSavedDrawer={() => setSavedDrawerOpen(true)}
        onOpenConsultationModal={() => handleOpenConsultation()}
      />

      {/* Main Content View Switcher */}
      <main className="flex-1">
        {activePage === 'home' && (
          <BrandPhilosophyView
            onNavigate={setActivePage}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        )}

        {activePage === 'about' && (
          <BrandPhilosophyView
            onNavigate={setActivePage}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        )}

        {activePage === 'wardrobe' && (
          <WardrobesView
            onOpenConsultation={(prefills) => handleOpenConsultation({ category: 'Гардеробная', ...prefills })}
            onBookmarkItem={(item) => handleToggleBookmark(item as Product)}
            isBookmarked={savedProductIds.includes('wardrobe-bespoke-main')}
          />
        )}

        {activePage === 'kitchens' && (
          <KitchensView
            onSelectProduct={(product) => setSelectedProductDetail(product)}
            onBookmarkProduct={handleToggleBookmark}
            bookmarkedIds={savedProductIds}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {activePage === 'collections' && (
          <CollectionsOverview
            onNavigate={setActivePage}
            onSelectProduct={(product) => setSelectedProductDetail(product)}
            onBookmarkProduct={handleToggleBookmark}
            bookmarkedIds={savedProductIds}
            onOpenConsultation={handleOpenConsultation}
          />
        )}

        {activePage === 'contacts' && <ContactsView />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={setActivePage}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      {/* Consultation & AI Estimator Modal */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        initialPrefills={consultationPrefills}
      />

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProductDetail}
        onClose={() => setSelectedProductDetail(null)}
        onBookmark={handleToggleBookmark}
        isBookmarked={selectedProductDetail ? savedProductIds.includes(selectedProductDetail.id) : false}
        onRequestQuote={(product) => handleOpenConsultation({ category: product.category, material: product.specifications.materials })}
      />

      {/* Saved Favorites Drawer */}
      <SavedDrawer
        isOpen={savedDrawerOpen}
        onClose={() => setSavedDrawerOpen(false)}
        savedProducts={savedProducts}
        onRemoveItem={(id) => setSavedProductIds((prev) => prev.filter((i) => i !== id))}
        onRequestAllQuote={() => handleOpenConsultation({ userNotes: `Расчет сохраненной подборки: ${savedProducts.map((s) => s.title).join(', ')}` })}
      />

    </div>
  );
}
