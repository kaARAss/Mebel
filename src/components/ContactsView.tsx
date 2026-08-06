import React, { useState } from 'react';
import { SHOWROOM_LOCATIONS } from '../data/mockData';
import { MapPin, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';

export const ContactsView: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('Москва');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const activeShowroom = SHOWROOM_LOCATIONS.find((s) => s.city === selectedCity) || SHOWROOM_LOCATIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="contacts-view" className="bg-[#121214] text-stone-100 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <p className="text-[10px] tracking-[0.3em] uppercase text-amber-200/90 font-medium">
            ПРИВАТНЫЙ ПОКАЗ
          </p>
          <h1 className="text-4xl lg:text-6xl font-serif tracking-tight text-white">
            Контакты и шоурумы
          </h1>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed font-light">
            Запишитесь на индивидуальную консультацию в нашем флагманском пространстве. Наши архитекторы продемонстрируют образцы материалов и составят первичный проект.
          </p>
        </div>

        {/* City Tabs */}
        <div className="flex items-center space-x-3 border-b border-white/10 pb-4 mb-12">
          {SHOWROOM_LOCATIONS.map((s) => (
            <button
              key={s.city}
              onClick={() => setSelectedCity(s.city)}
              className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase font-medium rounded-xs transition-all cursor-pointer ${
                selectedCity === s.city
                  ? 'bg-stone-100 text-stone-950 font-semibold shadow-md'
                  : 'text-stone-400 hover:text-stone-200 hover:bg-white/5'
              }`}
            >
              {s.city}
            </button>
          ))}
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Showroom Information */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#18181c] border border-white/10 p-8 rounded-sm space-y-6">
              <span className="text-[10px] tracking-widest text-amber-200 uppercase font-semibold">
                ФЛАГМАНСКОЕ ПРОСТРАНСТВО — {activeShowroom.city.toUpperCase()}
              </span>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3 text-stone-300">
                  <MapPin className="w-5 h-5 text-amber-200 shrink-0 mt-0.5" />
                  <span className="text-sm font-light leading-relaxed">{activeShowroom.address}</span>
                </div>

                <div className="flex items-center space-x-3 text-stone-300">
                  <Phone className="w-5 h-5 text-amber-200 shrink-0" />
                  <a href={`tel:${activeShowroom.phone}`} className="text-sm hover:text-amber-200 transition-colors font-mono">
                    {activeShowroom.phone}
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-stone-300">
                  <Clock className="w-5 h-5 text-amber-200 shrink-0" />
                  <span className="text-sm font-light">{activeShowroom.hours}</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder Graphic */}
            <div className="relative aspect-[16/10] rounded-sm overflow-hidden border border-white/10 bg-stone-900 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=85"
                alt="Map preview"
                className="w-full h-full object-cover filter grayscale contrast-125 opacity-60"
              />
              <div className="absolute inset-0 bg-stone-950/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="bg-stone-950/90 border border-white/20 px-4 py-2 text-xs tracking-widest uppercase text-white rounded-xs">
                  {activeShowroom.city} / AESTHETICA SHOWROOM
                </span>
              </div>
            </div>
          </div>

          {/* Appointment Form */}
          <div className="lg:col-span-7 bg-[#18181c] border border-white/10 p-8 lg:p-10 rounded-sm">
            <h2 className="text-2xl font-serif text-white mb-2">
              Запись на приватный визит
            </h2>
            <p className="text-stone-400 text-xs font-light mb-8">
              Заполните форму, и персональный архитектор свяжется с вами в течение 30 минут для подтверждения времени.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-amber-300 mx-auto" />
                <h3 className="text-xl font-serif text-white">Визит подтвержден</h3>
                <p className="text-stone-300 text-xs font-light max-w-md mx-auto">
                  Благодарим за обращение в AESTHETICA. Мы подготовим индивидуальные образцы шпона и мрамора к вашему приходу.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-stone-800 text-stone-200 text-xs tracking-widest uppercase rounded-xs"
                >
                  Оформить новую заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-2">
                      ВАШЕ ИМЯ *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Александр"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-2">
                      ТЕЛЕФОН *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+7 (999) 000-00-00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-2">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      placeholder="client@residence.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-2">
                      УДОБНАЯ ДАТА И ВРЕМЯ
                    </label>
                    <input
                      type="text"
                      placeholder="Завтра, в 15:00"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest text-stone-400 uppercase font-medium mb-2">
                    ПОЖЕЛАНИЯ К ПОКАЗУ / ТИП ПОМЕЩЕНИЯ
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Интересует проектирование кухни с мраморным островом для загородного дома..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-xs focus:outline-none focus:border-amber-200 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-stone-100 hover:bg-amber-100 text-stone-950 text-xs font-medium tracking-[0.2em] uppercase transition-all duration-200 flex items-center justify-center space-x-2 rounded-xs cursor-pointer shadow-xl"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ПОДТВЕРДИТЬ ЗАПИСЬ</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
