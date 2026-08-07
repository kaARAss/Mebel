import { useRef } from "react";

const GlowCard = ({ card, index, children, className }) => {
  const cardRefs = useRef([]);

  const handleMouseMove = (index) => (e) => {
    const cardEl = cardRefs.current[index];
    if (!cardEl) return;
    const rect = cardEl.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    let angle = Math.atan2(mouseY, mouseX) * (180 / Math.PI);
    angle = (angle + 360) % 360;
    cardEl.style.setProperty("--start", angle + 60);
  };

  return (
    <div
      ref={(el) => (cardRefs.current[index] = el)}
      onMouseMove={handleMouseMove(index)}
      className={`card card-border timeline-card rounded-xl p-8 md:p-10 flex flex-col justify-between ${className || "mb-5 break-inside-avoid-column"}`}
    >
      <div className="glow"></div>
      <div className="flex-1">
        <div className="flex items-center gap-1 mb-5">
          {Array.from({ length: 5 }, (_, i) => (
            <img key={i} src={new URL('../assets/svgs/star.svg', import.meta.url).href} alt="star" className="size-5" />
          ))}
        </div>
        <div className="mb-8">
          <p className="text-white-50 text-lg">{card.review}</p>
        </div>
      </div>
      <div className="mt-auto">
        {children}
      </div>
    </div>
  );
};

export default GlowCard;
