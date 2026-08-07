import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import AnimatedCounter from "../components/AnimatedCounter";
import Button from "../components/Button";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.2, duration: 1, ease: "power2.inOut" }
    );
  });

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* FULL SCREEN BACKGROUND IMAGE */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/furniture-bg.jpg" 
          alt="Мебель Мир Интерьер" 
          className="w-full h-full object-cover filter brightness-[0.6] contrast-125" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-20 pt-20">
        {/* CENTERED: Hero Content */}
        <header className="flex flex-col items-center justify-center text-center">
          <div className="flex flex-col gap-6 items-center">
            <div className="hero-text">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white tracking-wide">
                Премиальная мебель
              </h1>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-amber-300 mt-2">
                на заказ
              </h1>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mt-2">
                от производителя
              </h1>
            </div>
            
            <p className="text-stone-300 md:text-xl font-light max-w-2xl mt-4 tracking-wide">
              Мы создаем индивидуальные гардеробные, шкафы-купе и кабинеты из натурального шпона и калиброванного камня с 10-летней гарантией.
            </p>
            
            <div className="mt-8">
              <Button
                text="Запросить расчет"
                className=""
                id="counter"
              />
            </div>
          </div>
        </header>
      </div>
      <AnimatedCounter />
    </section>
  );
};
export default Hero;
