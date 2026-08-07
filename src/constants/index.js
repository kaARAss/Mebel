const navLinks = [
  {
    name: "Галерея",
    link: "#work",
  },
  {
    name: "Опыт",
    link: "#experience",
  },
  {
    name: "Материалы",
    link: "#skills",
  },
  {
    name: "Отзывы",
    link: "#testimonials",
  },
];
const words = [
  { text: "Качество", imgPath: new URL('../assets/images/ideas.svg', import.meta.url).href },
  { text: "Дизайн", imgPath: new URL('../assets/images/concepts.svg', import.meta.url).href },
  { text: "Материалы", imgPath: new URL('../assets/images/designs.svg', import.meta.url).href },
  { text: "Интерьер", imgPath: new URL('../assets/images/code.svg', import.meta.url).href },
  { text: "Качество", imgPath: new URL('../assets/images/ideas.svg', import.meta.url).href },
  { text: "Дизайн", imgPath: new URL('../assets/images/concepts.svg', import.meta.url).href },
  { text: "Материалы", imgPath: new URL('../assets/images/designs.svg', import.meta.url).href },
  { text: "Интерьер", imgPath: new URL('../assets/images/code.svg', import.meta.url).href },
];
const counterItems = [
  { value: 15, suffix: "+", label: "Лет на рынке" },
  { value: 500, suffix: "+", label: "Довольных клиентов" },
  { value: 300, suffix: "+", label: "Реализованных проектов" },
  { value: 10, suffix: "лет", label: "Гарантии на фурнитуру" },
];
const logoIconsList = [
  { imgPath: new URL('../assets/svgs/company-logo-1.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-2.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-3.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-4.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-5.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-6.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-7.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-8.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-9.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-10.svg', import.meta.url).href },
  { imgPath: new URL('../assets/svgs/company-logo-11.svg', import.meta.url).href },
];
const abilities = [
  {
    imgPath: new URL('../assets/svgs/seo.svg', import.meta.url).href,
    title: "Безупречное качество",
    desc: "Мы используем только премиальные материалы и австрийскую фурнитуру Blum для идеальной работы мебели.",
  },
  {
    imgPath: new URL('../assets/svgs/chat.svg', import.meta.url).href,
    title: "Прозрачная коммуникация",
    desc: "Держим вас в курсе на каждом этапе, от 3D-проекта до финального монтажа.",
  },
  {
    imgPath: new URL('../assets/svgs/time.svg', import.meta.url).href,
    title: "Точно в срок",
    desc: "Строго соблюдаем сроки производства, гарантируя готовность вашего интерьера вовремя.",
  },
];
const techStackImgs = [
  { name: "Шпон Ореха", imgPath: "https://images.unsplash.com/photo-1558211583-d26f610c1eb1?auto=format&fit=crop&w=1000&q=80" },
  { name: "Мрамор Calacatta", imgPath: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=80" },
  { name: "МДФ Эмаль", imgPath: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80" },
  { name: "Закаленное стекло", imgPath: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80" },
  { name: "Латунь", imgPath: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80" },
];
const techStackIcons = [
  { name: "React Developer", modelPath: new URL('../assets/models/react_logo-transformed.glb', import.meta.url).href, scale: 1, rotation: [0, 0, 0] },
  { name: "Python Developer", modelPath: new URL('../assets/models/python-transformed.glb', import.meta.url).href, scale: 0.8, rotation: [0, 0, 0] },
  { name: "Backend Developer", modelPath: new URL('../assets/models/node-transformed.glb', import.meta.url).href, scale: 5, rotation: [0, -Math.PI / 2, 0] },
  { name: "Interactive Developer", modelPath: new URL('../assets/models/three.js-transformed.glb', import.meta.url).href, scale: 0.05, rotation: [0, 0, 0] },
  { name: "Project Manager", modelPath: new URL('../assets/models/git-svg-transformed.glb', import.meta.url).href, scale: 0.05, rotation: [0, -Math.PI / 4, 0] },
];
const expCards = [
  {
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания.",
    imgPath: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=800&q=80",
    logoPath: new URL('../assets/svgs/logo1.svg', import.meta.url).href,
    title: "Проект «Elegance»",
    date: "Январь 2024",
    responsibilities: [
      "Разработка индивидуального 3D-проекта",
      "Использование темного дуба со стеклянными фасадами",
      "Интеграция сенсорной LED-подсветки",
    ],
  },
  {
    review: "Отличный сервис на всех этапах: от первого проекта до финальной уборки после монтажа.",
    imgPath: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80",
    logoPath: new URL('../assets/svgs/logo2.svg', import.meta.url).href,
    title: "Проект «Monolith»",
    date: "Март 2024",
    responsibilities: [
      "Производство гостиной стенки из натурального шпона",
      "Подбор матовых панелей и фурнитуры Blum",
      "Бесшовный монтаж на объекте",
    ],
  },
  {
    review: "Мебель Мир — это уровень, который сложно найти даже в Европе. Сделали роскошный кабинет.",
    imgPath: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    logoPath: new URL('../assets/svgs/logo3.svg', import.meta.url).href,
    title: "Проект «Executive»",
    date: "Май 2024",
    responsibilities: [
      "Солидный рабочий кабинет из массива дерева",
      "Кожаные вставки и латунные акценты",
      "Продуманная эргономика для работы",
    ],
  },
];
const expLogos = [
  { name: "logo1", imgPath: new URL('../assets/svgs/logo1.svg', import.meta.url).href },
  { name: "logo2", imgPath: new URL('../assets/svgs/logo2.svg', import.meta.url).href },
  { name: "logo3", imgPath: new URL('../assets/svgs/logo3.svg', import.meta.url).href },
];
const testimonials = [
  {
    name: "Елена С.",
    mentions: "@elena_s",
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания. Идеально вписалась в сложную геометрию комнаты.",
    imgPath: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Александр В.",
    mentions: "@alex_v",
    review: "Мебель Мир — это уровень, который сложно найти даже в Европе. Сделали роскошный кабинет из ореха. Все гости восхищаются. Спасибо команде!",
    imgPath: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Мария и Иван",
    mentions: "@maria_ivan",
    review: "Отличный сервис на всех этапах: от первого 3D проекта до финальной уборки после монтажа. Очень довольны нашей новой мебелью в гостиной.",
    imgPath: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
];
const socialImgs = [
  { name: "insta", imgPath: new URL('../assets/svgs/insta.svg', import.meta.url).href },
  { name: "fb", imgPath: new URL('../assets/svgs/fb.svg', import.meta.url).href },
  { name: "x", imgPath: new URL('../assets/svgs/x.svg', import.meta.url).href },
  { name: "linkedin", imgPath: new URL('../assets/svgs/linkedin.svg', import.meta.url).href },
];
export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
