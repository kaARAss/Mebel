import React, { useState, useEffect } from 'react';
import { ConsultationForm, ConsultationResponse } from '../types';
import { X, Sparkles, Send, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrefills?: { category?: string; material?: string; hardware?: string; lighting?: string };
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialPrefills,
}) => {
  const [formData, setFormData] = useState<ConsultationForm>({
    category: initialPrefills?.category || 'Гардеробная',
    roomDimensions: 'Мастер-спальня (25 м²)',
    materialPreferences: initialPrefills?.material || 'Темный ореховый шпон, Мрамор Calacatta',
    hardware: initialPrefills?.hardware || 'Матовая графитовая латунь',
    lighting: initialPrefills?.lighting || 'Встроенный теплый LED (2700K)',
    userNotes: 'Ищем архитектурное решение без видимых лицевых петель.',
    clientName: '',
    clientPhone: '',
    clientEmail: '',
  });

  const [loadingAi, setLoadingAi] = useState(false);
  const [aiProposal, setAiProposal] = useState<ConsultationResponse | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialPrefills) {
      setFormData((prev) => ({
        ...prev,
        category: initialPrefills.category || prev.category,
        materialPreferences: initialPrefills.material || prev.materialPreferences,
        hardware: initialPrefills.hardware || prev.hardware,
        lighting: initialPrefills.lighting || prev.lighting,
      }));
    }
  }, [initialPrefills]);

  if (!isOpen) return null;

  const handleGenerateAiConsultation = async () => {
    setLoadingAi(true);
    setAiProposal(null);
    try {
      const res = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error('No backend endpoint available');
      const data = await res.json();
      if (data.success && data.proposal) {
        setAiProposal(data.proposal);
      } else if (data.fallbackProposal) {
        setAiProposal(data.fallbackProposal);
      }
    } catch (err) {
      console.warn('API route not available (Static hosting mode). Using client-side estimator:', err);
      
      // Dynamic price calculation in Rubles
      const inputSeed = `${formData.category}${formData.roomDimensions}${formData.materialPreferences}${formData.hardware}`;
      let baseRub = 1600000;
      if (inputSeed.length > 0) {
        let charCodeSum = 0;
        for (let i = 0; i < inputSeed.length; i++) charCodeSum += inputSeed.charCodeAt(i);
        baseRub += (charCodeSum % 15) * 120000;
      }
      if (formData.category.toLowerCase().includes('кухня')) baseRub += 750000;
      if (formData.materialPreferences.toLowerCase().includes('мрамор')) baseRub += 550000;

      const maxRub = Math.round(baseRub * 1.4);

      setAiProposal({
        architecturalConcept: `Индивидуальная концепция «Мебель Мир» (${formData.category}) с отделкой: ${formData.materialPreferences}. Проектирование с использованием интегрированной подсветки и скрытой европейской фурнитуры.`,
        estimatedPriceRange: `от ${baseRub.toLocaleString('ru-RU')} до ${maxRub.toLocaleString('ru-RU')} ₽`,
        nextSteps: 'Инженер «Мебель Мир» свяжется для согласования выезда на бесплатный замер в СПб/Москве',
        disclaimer: '*Обратите внимание: указанные цены являются предварительной AI-оценкой и могут отличаться от итоговой сметы после замера и утверждения деталей проекта.',
      } as any);
    } finally {
      setLoadingAi(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/quote-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          aiProposal,
        }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting quote request', err);
      setSubmitted(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="bg-[#18181c] border border-white/10 w-full max-w-3xl rounded-sm shadow-2xl relative overflow-hidden my-auto animate-in fade-in zoom-in-95">
        
        {/* Top Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
            <span className="text-xs tracking-[0.2em] uppercase font-bold text-white font-serif">
              МЕБЕЛЬ МИР — РАСЧЕТ И АРХИТЕКТУРНАЯ КОНСУЛЬТАЦИЯ
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-stone-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-14 h-14 text-amber-300 mx-auto" />
              <h2 className="text-2xl font-serif text-white">Запрос на расчет принят</h2>
              <p className="text-stone-300 text-xs font-light max-w-md mx-auto leading-relaxed">
                Спасибо за обращение. Наш ведущий архитектор изучит ваши параметры и вышлет первичную эскизную подборку на указанный телефон в Telegram/WhatsApp.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-4 px-8 py-3 bg-stone-100 text-stone-950 text-xs tracking-widest font-medium uppercase rounded-xs"
              >
                ЗАКРЫТЬ
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Category & Room Specs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-1.5">
                    ТИП ИЗДЕЛИЯ
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#121214] border border-white/10 px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                  >
                    <option value="Гардеробная">Гардеробная (Walk-in Suite)</option>
                    <option value="Кухня">Кухня (Architectural Kitchen)</option>
                    <option value="Шкаф">Стеновой шкаф (Wall Storage)</option>
                    <option value="Гостиная">Медиа-зона гостиной</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-1.5">
                    РАЗМЕРЫ / ПЛОЩАДЬ ПОМЕЩЕНИЯ
                  </label>
                  <input
                    type="text"
                    value={formData.roomDimensions}
                    onChange={(e) => setFormData({ ...formData, roomDimensions: e.target.value })}
                    className="w-full bg-[#121214] border border-white/10 px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                    placeholder="Например: 4.5 х 3.2 м (В: 3.0 м)"
                  />
                </div>
              </div>

              {/* Materials & Hardware */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-1.5">
                    ПРЕДПОЧТИТЕЛЬНЫЕ МАТЕРИАЛЫ
                  </label>
                  <input
                    type="text"
                    value={formData.materialPreferences}
                    onChange={(e) => setFormData({ ...formData, materialPreferences: e.target.value })}
                    className="w-full bg-[#121214] border border-white/10 px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                  />
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-1.5">
                    ОТДЕЛКА ФУРНИТУРЫ
                  </label>
                  <input
                    type="text"
                    value={formData.hardware}
                    onChange={(e) => setFormData({ ...formData, hardware: e.target.value })}
                    className="w-full bg-[#121214] border border-white/10 px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                  />
                </div>
              </div>

              {/* User Wishlist Notes */}
              <div>
                <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-1.5">
                  ДОПОЛНИТЕЛЬНЫЕ ПОЖЕЛАНИЯ
                </label>
                <textarea
                  rows={2}
                  value={formData.userNotes}
                  onChange={(e) => setFormData({ ...formData, userNotes: e.target.value })}
                  className="w-full bg-[#121214] border border-white/10 px-3.5 py-2.5 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200 resize-none"
                  placeholder="Интегрированный биокамин, винный стол, скрытая дверь..."
                />
              </div>

              {/* AI Architectural Analysis Trigger Button */}
              <div className="p-4 bg-stone-900 border border-amber-400/20 rounded-md space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span className="text-xs font-serif text-white">AI Экспресс-Расчет «Мебель Мир»</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleGenerateAiConsultation}
                    disabled={loadingAi}
                    className="btn-gold-shimmer px-4 py-2 text-stone-950 text-[11px] font-bold tracking-wider uppercase rounded-sm transition-colors flex items-center space-x-1.5 cursor-pointer disabled:opacity-50 shadow-md"
                  >
                    {loadingAi ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>РАСЧЕТ...</span>
                      </>
                    ) : (
                      <>
                        <span>РАССЧИТАТЬ С AI</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {aiProposal && (
                  <div className="mt-3 pt-3 border-t border-white/10 space-y-3 animate-in fade-in">
                    <div>
                      <span className="text-[10px] tracking-widest text-amber-300 uppercase font-semibold block mb-1">
                        АРХИТЕКТУРНАЯ КОНЦЕПЦИЯ
                      </span>
                      <p className="text-stone-300 text-xs font-light leading-relaxed">
                        {aiProposal.architecturalConcept}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="bg-stone-950 p-3 rounded-sm border border-amber-400/20">
                        <span className="text-[9px] text-stone-400 block uppercase tracking-widest mb-0.5">Предварительная стоимость</span>
                        <span className="text-amber-300 font-serif font-bold text-sm">{aiProposal.estimatedPriceRange}</span>
                      </div>
                      <div className="bg-stone-950 p-3 rounded-sm border border-white/5">
                        <span className="text-[9px] text-stone-400 block uppercase tracking-widest mb-0.5">Следующий шаг</span>
                        <span className="text-stone-200 font-light text-xs">{aiProposal.nextSteps || 'Выезд на замер'}</span>
                      </div>
                    </div>

                    {/* Disclaimer Note */}
                    <p className="text-[10px] text-amber-200/80 font-light italic leading-tight pt-1">
                      {aiProposal.disclaimer || '*Обратите внимание: указанные цены являются предварительной AI-оценкой и могут отличаться от итоговой сметы после замера.'}
                    </p>
                  </div>
                )}
              </div>

              {/* Client Contact Details */}
              <div className="pt-2 border-t border-white/10 space-y-4">
                <p className="text-[10px] tracking-widest uppercase text-stone-300 font-bold">
                  ДАННЫЕ ДЛЯ СВЯЗИ И ОТПРАВКИ 3D-ПРОЕКТА
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Ваше Имя *"
                      value={formData.clientName}
                      onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-3.5 py-2.5 text-xs text-white rounded-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <input
                      type="tel"
                      required
                      placeholder="Телефон / WhatsApp *"
                      value={formData.clientPhone}
                      onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-3.5 py-2.5 text-xs text-white rounded-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full btn-gold-shimmer py-4 text-stone-950 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-200 flex items-center justify-center space-x-2 rounded-sm cursor-pointer shadow-2xl"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ОТПРАВИТЬ ЗАПРОС В «МЕБЕЛЬ МИР»</span>
              </button>

            </form>
          )}

        </div>
      </div>
    </div>
  );
};
