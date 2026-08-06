import React, { useState } from 'react';
import { SHOWROOM_LOCATIONS } from '../data/mockData';
import { MapPin, Phone, Clock, Send, CheckCircle2, ExternalLink } from 'lucide-react';

export const ContactsView: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState('Санкт-Петербург');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    preferredDate: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const activeShowroom = SHOWROOM_LOCATIONS.find((s) => s.city === selectedCity) || SHOWROOM_LOCATIONS[0];
  const yandexMapUrl = "https://yandex.ru/profile/1110715603?lang=ru&no-distribution=1&view-state=mini&source=wizbiz_new_map_single&ysclid=mshfm79i0772748710";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="contacts-view" className="bg-[#121214] text-stone-100 min-h-screen pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-12 animate-fade-in-up">
          <p className="text-[10px] tracking-[0.3em] uppercase text-amber-300 font-semibold">
            ФЛАГМАНСКИЕ ШОУРУМЫ И ФАБРИКА
          </p>
          <h1 className="text-4xl lg:text-6xl font-serif tracking-tight text-white">
            Контакты «Мебель Мир»
          </h1>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed font-light">
            Приглашаем посетить наше производство и шоурум в Санкт-Петербурге по адресу <b>ул. Химиков, 28</b>. Вы сможете оценить образцы редкого шпона, натурального мрамора, работу фурнитуры и заказать 3D-проект.
          </p>
        </div>

        {/* City Tabs */}
        <div className="flex items-center space-x-3 border-b border-white/10 pb-4 mb-12">
          {SHOWROOM_LOCATIONS.map((s) => (
            <button
              key={s.city}
              onClick={() => setSelectedCity(s.city)}
              className={`px-5 py-2.5 text-xs tracking-[0.2em] uppercase font-bold rounded-sm transition-all cursor-pointer ${
                selectedCity === s.city
                  ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-400/30'
                  : 'text-stone-300 hover:text-white hover:bg-white/5'
              }`}
            >
              {s.city}
            </button>
          ))}
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Showroom Information & Yandex Map Link */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#18181c] border border-amber-400/20 p-8 rounded-md space-y-6 shadow-xl">
              <span className="text-[10px] tracking-widest text-amber-300 uppercase font-bold">
                {activeShowroom.city.toUpperCase()} — {activeShowroom.city === 'Санкт-Петербург' ? 'ГЛАВНОЕ ПРОИЗВОДСТВО И ШОУРУМ' : 'ШОУРУМ'}
              </span>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3 text-stone-200">
                  <MapPin className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium leading-relaxed">{activeShowroom.address}</span>
                </div>

                <div className="flex items-center space-x-3 text-stone-200">
                  <Phone className="w-5 h-5 text-amber-300 shrink-0" />
                  <a href={`tel:${activeShowroom.phone}`} className="text-sm hover:text-amber-300 transition-colors font-mono">
                    {activeShowroom.phone}
                  </a>
                </div>

                <div className="flex items-center space-x-3 text-stone-200">
                  <Clock className="w-5 h-5 text-amber-300 shrink-0" />
                  <span className="text-sm font-light">{activeShowroom.hours}</span>
                </div>
              </div>

              {/* Action Button for Yandex Maps */}
              <div className="pt-2">
                <a
                  href={yandexMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn-outline-gold py-3 px-4 text-amber-200 text-xs font-bold tracking-widest uppercase rounded-sm flex items-center justify-center space-x-2 cursor-pointer transition-all hover:bg-amber-400 hover:text-stone-950"
                >
                  <MapPin className="w-4 h-4 text-amber-300 group-hover:text-stone-950" />
                  <span>ОТКРЫТЬ НА ЯНДЕКС.КАРТАХ</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Embedded Yandex Map Widget / Interactive Card */}
            <div className="relative rounded-md overflow-hidden border border-amber-400/20 bg-stone-900 shadow-2xl space-y-3">
              <div className="p-4 bg-stone-900 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center space-x-2 text-xs font-semibold text-white">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Геолокация: Санкт-Петербург, ул. Химиков, 28</span>
                </div>
                <a
                  href={yandexMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-amber-300 hover:underline flex items-center space-x-1"
                >
                  <span>Профиль Яндекс</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="relative aspect-[16/10] overflow-hidden group">
                <iframe
                  title="Мебель Мир Яндекс Карта"
                  src="https://yandex.ru/map-widget/v1/?z=16&ol=biz&oid=1110715603"
                  className="w-full h-full border-0 filter brightness-90 contrast-110"
                  allowFullScreen={true}
                />
              </div>
            </div>
          </div>

          {/* Appointment Form */}
          <div className="lg:col-span-7 bg-[#18181c] border border-amber-400/20 p-8 lg:p-10 rounded-md shadow-2xl">
            <h2 className="text-2xl font-serif text-white mb-2">
              Записаться на визит или замер
            </h2>
            <p className="text-stone-300 text-xs font-light mb-8">
              Заполните форму, и инженер-дизайнер «Мебель Мир» свяжется с вами в течение 15 минут для согласования удобного времени.
            </p>

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-fade-in-up">
                <CheckCircle2 className="w-12 h-12 text-amber-300 mx-auto" />
                <h3 className="text-xl font-serif text-white">Заявка принята</h3>
                <p className="text-stone-300 text-xs font-light max-w-md mx-auto">
                  Благодарим за обращение в «Мебель Мир». Наш специалист подготовит образцы материалов и свяжется с вами.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 bg-stone-800 text-stone-200 text-xs tracking-widest uppercase rounded-sm hover:bg-stone-700"
                >
                  Отправить еще одну заявку
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-300 uppercase font-bold mb-2">
                      ВАШЕ ИМЯ *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Александр"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-300 uppercase font-bold mb-2">
                      ТЕЛЕФОН *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+7 (812) 000-00-00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-300 uppercase font-bold mb-2">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      placeholder="client@mail.ru"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-widest text-stone-300 uppercase font-bold mb-2">
                      УДОБНАЯ ДАТА И ВРЕМЯ
                    </label>
                    <input
                      type="text"
                      placeholder="Завтра, 14:00"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-widest text-stone-300 uppercase font-bold mb-2">
                    ПОЖЕЛАНИЯ К ПРОЕКТУ / ГАБАРИТЫ
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Планируем кухню и гардеробную в Санкт-Петербурге, нужен выезд замерщика..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-[#121214] border border-white/10 px-4 py-3 text-xs text-white rounded-sm focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-gold-shimmer py-4 text-stone-950 text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center space-x-2 rounded-sm cursor-pointer shadow-2xl"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ОТПРАВИТЬ ЗАЯВКУ В «МЕБЕЛЬ МИР»</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
