import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import TitleHeader from "../components/TitleHeader";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contacts = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      );
      setForm({ name: "", phone: "", message: "" });
    } catch (error) {
      console.error("EmailJS Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-20 min-h-screen relative">
      <div className="absolute inset-0 bg-cover bg-center bg-fixed opacity-[0.03] pointer-events-none z-0" style={{ backgroundImage: `url(${"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=80"})` }} />
      <div className="relative z-10">
      <div className="max-w-7xl mx-auto px-5">
        <TitleHeader title="Свяжитесь с нами" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-16">
          
          {/* Info & Map Column */}
          <div className="flex flex-col gap-10">
            <div className="card-border rounded-2xl p-8 bg-[#151922]">
              <h3 className="text-2xl font-bold mb-6">Контактная информация</h3>
              <ul className="flex flex-col gap-6">
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-amber-500/10 text-amber-500">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Наш адрес</h4>
                    <p className="text-white/60 mt-1">г. Санкт-Петербург, ул. Химиков, 28</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-amber-500/10 text-amber-500">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Телефон</h4>
                    <p className="text-white/60 mt-1">+7 (921) 907-22-08</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-amber-500/10 text-amber-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Email</h4>
                    <p className="text-white/60 mt-1">info@mebelmir.ru</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-amber-500/10 text-amber-500">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Режим работы</h4>
                    <p className="text-white/60 mt-1">Пн-Пт: 09:00 - 18:00<br/>Сб-Вс: Выходной</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="card-border rounded-2xl p-4 bg-[#151922] h-80 overflow-hidden relative">
              {/* Yandex Map */}
              <iframe 
                src="https://yandex.ru/map-widget/v1/?ll=30.481346%2C59.974347&mode=search&oid=1110715603&ol=biz&z=16&l=sat" 
                width="100%" 
                height="100%" 
                frameBorder="0"
                allowFullScreen={true}
                className="rounded-xl"
              ></iframe>
            </div>
          </div>

          {/* Form Column */}
          <div className="card-border rounded-2xl p-8 lg:p-10 bg-[#151922] flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Оставить заявку</h3>
            <p className="text-white/60 mb-8">Оставьте свои контактные данные, и наш менеджер свяжется с вами для уточнения деталей.</p>
            
                        <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="w-full flex flex-col gap-7 flex-1 mt-4"
            >
              <div>
                <label htmlFor="name" className="text-sm text-white/80 mb-2 block">Ваше имя</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Как к вам обращаться?"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500/50 transition-colors"
                  required
                />
              </div>
              <div>
                <label htmlFor="phone" className="text-sm text-white/80 mb-2 block">Ваш телефон</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+7 (___) ___-__-__"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500/50 transition-colors"
                  required
                />
              </div>
              <div className="flex-1">
                <label htmlFor="message" className="text-sm text-white/80 mb-2 block">Комментарий</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Опишите, что вы хотели бы заказать..."
                  rows="5"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500/50 transition-colors h-full min-h-[120px]"
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="mt-10 bg-amber-500 hover:bg-amber-400 active:scale-95 transition-all duration-200 text-[#151922] font-bold rounded-lg px-8 py-4 self-start text-lg shadow-[0_0_15px_rgba(245,158,11,0.2)] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Отправка..." : "Отправить заявку"}
              </button>
            </form>
          </div>

        </div>
      </div>
      </div>
    </div>
  );
};

export default Contacts;
