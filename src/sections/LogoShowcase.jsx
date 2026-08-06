import React from 'react';

const materials = [
  "Натуральный шпон",
  "Фурнитура Blum",
  "Мрамор Calacatta",
  "Массив дуба",
  "МДФ Эмаль",
  "Скрытый монтаж",
  "Закаленное стекло",
  "Латунные акценты",
  "Фурнитура Hettich"
];

const TextItem = ({ text }) => {
  return (
    <div className="flex-none flex items-center justify-center">
      <span className="text-3xl md:text-5xl font-serif text-white/30 hover:text-white/80 transition-colors duration-500 tracking-wider uppercase whitespace-nowrap px-8 md:px-12">
        {text}
      </span>
      <span className="text-amber-500 text-xl md:text-3xl">✦</span>
    </div>
  );
};

const LogoShowcase = () => (
  <div className="md:my-20 my-10 relative overflow-hidden py-10">
    <div className="gradient-edge z-10" />
    <div className="gradient-edge z-10" />

    {/* Modern flex marquee that perfectly loops */}
    <div className="flex w-max animate-infinite-scroll">
      <div className="flex items-center">
        {materials.map((text, index) => (
          <TextItem key={"first-" + index} text={text} />
        ))}
      </div>
      <div className="flex items-center">
        {materials.map((text, index) => (
          <TextItem key={"second-" + index} text={text} />
        ))}
      </div>
    </div>
  </div>
);

export default LogoShowcase;
