import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize, Minimize, X } from "lucide-react";
import { Link } from "react-router-dom";
import TitleHeader from "../components/TitleHeader";

const categories = ["Все", "Кухни", "Шкафы-купе", "Прихожие", "Гардеробные", "Детские", "Гостиные"];

const getSingularTitle = (category) => {
  const map = {
    "Кухни": "Кухня",
    "Шкафы-купе": "Шкаф-купе",
    "Прихожие": "Прихожая",
    "Гардеробные": "Гардеробная",
    "Детские": "Детская",
    "Гостиные": "Гостиная"
  };
  return map[category] || category;
};

const generateItems = (category, count, startId, baseImage) => {
  return Array.from({ length: count }).map((_, i) => ({
    id: startId + i,
    category,
    title: `${getSingularTitle(category)} «Variant ${i + 1}»`,
    shortDesc: `Элегантное решение в категории "${category.toLowerCase()}" для вашего интерьера.`,
    fullDesc: `Подробное описание для товара из категории "${category}". Высококачественные материалы, надежная фурнитура, стильный дизайн, который впишется в любой современный интерьер. Мы используем только проверенные комплектующие и экологически чистые материалы для обеспечения долговечности и комфорта использования каждый день.`,
        images: [
      baseImage,
      "https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595526114101-1b0726ce9539?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=80"
    ],
    price: `от ${(100 + i * 20)} 000 ₽`,
    materials: "ЛДСП Egger, Фурнитура Hettich, Алюминиевый профиль, МДФ эмаль"
  }));
};

const catalogItems = [
  ...generateItems("Кухни", 6, 100, "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"),
  ...generateItems("Шкафы-купе", 6, 200, "https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&w=800&q=80"),
  ...generateItems("Прихожие", 6, 300, "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"),
  ...generateItems("Гардеробные", 6, 400, "https://images.unsplash.com/photo-1595526114101-1b0726ce9539?auto=format&fit=crop&w=800&q=80"),
  ...generateItems("Детские", 6, 500, "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"),
  ...generateItems("Гостиные", 6, 600, "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=80"),
];

const ImageCarousel = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const next = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = (e) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const toggleFullscreen = (e) => {
    e.stopPropagation();
    setIsFullscreen(!isFullscreen);
  };

  const CarouselContent = ({ isFull }) => (
    <div className={`relative group ${isFull ? 'w-full h-full flex items-center justify-center' : 'w-full h-64 md:h-80 rounded-xl overflow-hidden'}`}>
      <AnimatePresence initial={false} mode="wait">
        <motion.img referrerPolicy="no-referrer" 
          key={currentIndex}
          src={images[currentIndex]} 
          alt="gallery"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className={`${isFull ? 'max-w-[90vw] max-h-[90vh] object-contain rounded-xl' : 'w-full h-full object-cover'}`}
        />
      </AnimatePresence>
      <button onClick={prev} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-amber-500">
        <ChevronLeft size={24} />
      </button>
      <button onClick={next} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-amber-500">
        <ChevronRight size={24} />
      </button>
      <button onClick={toggleFullscreen} className="absolute top-4 right-4 p-2 bg-black/50 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-amber-500 z-10">
        {isFull ? <Minimize size={20} /> : <Maximize size={20} />}
      </button>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button 
            key={i} 
            onClick={(e) => { e.stopPropagation(); setCurrentIndex(i); }}
            className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-amber-500 w-4' : 'bg-white/50 hover:bg-white'}`} 
          />
        ))}
      </div>
    </div>
  );

  return (
    <>
      <CarouselContent isFull={false} />
      
      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center"
            onClick={toggleFullscreen}
          >
            <div onClick={(e) => e.stopPropagation()} className="relative w-full h-full flex items-center justify-center p-4">
              <CarouselContent isFull={true} />
              <button onClick={toggleFullscreen} className="absolute top-6 right-6 p-2 text-white hover:text-amber-500 transition-colors z-50">
                <X size={32} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Catalog = () => {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = activeCategory === "Все" 
    ? catalogItems 
    : catalogItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute inset-0 bg-cover bg-center bg-fixed opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: `url(${"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80"})` }} />
      <div className="relative z-10">
      <div className="max-w-7xl mx-auto px-5">
        <TitleHeader title="Наш каталог" />
        
        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 font-medium ${
                activeCategory === cat 
                  ? 'bg-amber-500 border-amber-500 text-black' 
                  : 'bg-transparent border-white/20 text-white hover:border-amber-500/50 hover:text-amber-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="card-border rounded-2xl overflow-hidden group bg-[#151922] flex flex-col h-full hover:border-amber-500/30 transition-colors"
              >
                <div className="relative h-64 overflow-hidden">
                  <img referrerPolicy="no-referrer" 
                    src={item.images[0]} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151922] via-transparent to-transparent opacity-80" />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-sm border border-white/10">
                    {item.category}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-amber-500 font-semibold mb-3">{item.price}</p>
                  <p className="text-white/60 mb-6 flex-1">{item.shortDesc}</p>
                  
                  <button 
                    onClick={() => setSelectedItem(item)}
                    className="w-full py-3 bg-white/5 border border-white/10 hover:border-amber-500/50 hover:bg-amber-500/10 text-white font-semibold rounded-lg transition-all"
                  >
                    Подробнее
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      </div>

      {/* Modal Details */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/60 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, type: "spring", bounce: 0.3 }}
              className="bg-[#151922] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 p-2 bg-black/40 hover:bg-amber-500 hover:text-black rounded-full z-10 transition-colors text-white"
              >
                <X size={24} />
              </button>

              <div className="p-6 md:p-10 mt-8 md:mt-0">
                <div className="mb-6">
                  <ImageCarousel images={selectedItem.images} />
                </div>
                
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="flex-1">
                    <div className="inline-block px-3 py-1 bg-amber-500/10 text-amber-500 rounded-full text-sm font-medium mb-4">
                      {selectedItem.category}
                    </div>
                    <h2 className="text-3xl font-bold mb-4">{selectedItem.title}</h2>
                    <p className="text-xl font-semibold text-amber-500 mb-6">{selectedItem.price}</p>
                    
                    <div className="space-y-6 text-white/80">
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">Описание</h4>
                        <p className="leading-relaxed">{selectedItem.fullDesc}</p>
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-white mb-2">Материалы и фурнитура</h4>
                        <p className="leading-relaxed bg-black/30 p-4 rounded-xl border border-white/5">{selectedItem.materials}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="w-full md:w-64 shrink-0">
                    <div className="bg-white/5 border border-white/10 p-6 rounded-xl sticky top-0">
                      <h4 className="font-semibold text-lg mb-4 text-center">Понравился проект?</h4>
                      <p className="text-sm text-white/60 mb-6 text-center">Оставьте заявку, и мы сделаем бесплатный расчет по вашим размерам.</p>
                      <Link to="/contacts" className="block w-full py-3 bg-amber-500 text-black font-semibold rounded-lg hover:bg-amber-400 transition-colors text-center">
                        Оставить заявку
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Catalog;
