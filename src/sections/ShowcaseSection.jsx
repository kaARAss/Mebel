import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const rydeRef = useRef(null);
  const libraryRef = useRef(null);
  const ycDirectoryRef = useRef(null);
  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );
    const cards = [rydeRef.current, libraryRef.current, ycDirectoryRef.current];
    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.3 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);
  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <div className="showcaselayout">
          <div ref={rydeRef} className="first-project-wrapper">
              <div className="image-wrapper">
                <img src={"https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&w=1000&q=80"} alt="Гардеробная Elegance" className="object-cover w-full h-full" />
              </div>
              <div className="text-content">
                <h2>
                  Гардеробные системы премиум-класса с идеальной эргономикой
                </h2>
                <p className="text-white-50 md:text-xl">
                  Индивидуальный дизайн, фасады из закаленного стекла и встроенная подсветка для безупречного хранения.
                </p>
              </div>
          </div>
          <div className="project-list-wrapper overflow-hidden">
            <div className="project" ref={libraryRef}>
                <div className="image-wrapper bg-[#FFEFDB]">
                  <img
                    src={"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80"}
                    alt="Гостиная Monolith"
                    className="object-cover w-full h-full"
                  />
                </div>
                <h2>Гостиная «Monolith» из натурального шпона</h2>
            </div>
            <div className="project" ref={ycDirectoryRef}>
                <div className="image-wrapper bg-[#FFE7EB]">
                  <img src={"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80"} alt="Кабинет Executive" className="object-cover w-full h-full" />
                </div>
                <h2>Солидный рабочий кабинет «Executive»</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AppShowcase;
