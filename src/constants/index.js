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
  { text: "Качество", imgPath: "images/ideas.svg" },
  { text: "Дизайн", imgPath: "images/concepts.svg" },
  { text: "Материалы", imgPath: "images/designs.svg" },
  { text: "Интерьер", imgPath: "images/code.svg" },
  { text: "Качество", imgPath: "images/ideas.svg" },
  { text: "Дизайн", imgPath: "images/concepts.svg" },
  { text: "Материалы", imgPath: "images/designs.svg" },
  { text: "Интерьер", imgPath: "images/code.svg" },
];
const counterItems = [
  { value: 15, suffix: "+", label: "Лет на рынке" },
  { value: 500, suffix: "+", label: "Довольных клиентов" },
  { value: 300, suffix: "+", label: "Реализованных проектов" },
  { value: 10, suffix: "лет", label: "Гарантии на фурнитуру" },
];
const logoIconsList = [
  { imgPath: "images/logos/company-logo-1.png" },
  { imgPath: "images/logos/company-logo-2.png" },
  { imgPath: "images/logos/company-logo-3.png" },
  { imgPath: "images/logos/company-logo-4.png" },
  { imgPath: "images/logos/company-logo-5.png" },
  { imgPath: "images/logos/company-logo-6.png" },
  { imgPath: "images/logos/company-logo-7.png" },
  { imgPath: "images/logos/company-logo-8.png" },
  { imgPath: "images/logos/company-logo-9.png" },
  { imgPath: "images/logos/company-logo-10.png" },
  { imgPath: "images/logos/company-logo-11.png" },
];
const abilities = [
  {
    imgPath: "images/seo.png",
    title: "Безупречное качество",
    desc: "Мы используем только премиальные материалы и австрийскую фурнитуру Blum для идеальной работы мебели.",
  },
  {
    imgPath: "images/chat.png",
    title: "Прозрачная коммуникация",
    desc: "Держим вас в курсе на каждом этапе, от 3D-проекта до финального монтажа.",
  },
  {
    imgPath: "images/time.png",
    title: "Точно в срок",
    desc: "Строго соблюдаем сроки производства, гарантируя готовность вашего интерьера вовремя.",
  },
];
const techStackImgs = [
  { name: "Шпон Ореха", imgPath: "https://images.unsplash.com/photo-1600607688969-a5bfcd64bd40?q=80&w=600&auto=format&fit=crop" },
  { name: "Мрамор Calacatta", imgPath: "https://images.unsplash.com/photo-1600566753086-00f18efc2291?q=80&w=600&auto=format&fit=crop" },
  { name: "МДФ Эмаль", imgPath: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?q=80&w=600&auto=format&fit=crop" },
  { name: "Закаленное стекло", imgPath: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop" },
  { name: "Латунь", imgPath: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=400&auto=format&fit=crop" },
];
const techStackIcons = [
  { name: "React Developer", modelPath: "models/react_logo-transformed.glb", scale: 1, rotation: [0, 0, 0] },
  { name: "Python Developer", modelPath: "models/python-transformed.glb", scale: 0.8, rotation: [0, 0, 0] },
  { name: "Backend Developer", modelPath: "models/node-transformed.glb", scale: 5, rotation: [0, -Math.PI / 2, 0] },
  { name: "Interactive Developer", modelPath: "models/three.js-transformed.glb", scale: 0.05, rotation: [0, 0, 0] },
  { name: "Project Manager", modelPath: "models/git-svg-transformed.glb", scale: 0.05, rotation: [0, -Math.PI / 4, 0] },
];
const expCards = [
  {
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания.",
    imgPath: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=400&auto=format&fit=crop",
    logoPath: "images/logo1.png",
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
    imgPath: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=400&auto=format&fit=crop",
    logoPath: "images/logo2.png",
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
    imgPath: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?q=80&w=400&auto=format&fit=crop",
    logoPath: "images/logo3.png",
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
  { name: "logo1", imgPath: "images/logo1.png" },
  { name: "logo2", imgPath: "images/logo2.png" },
  { name: "logo3", imgPath: "images/logo3.png" },
];
const testimonials = [
  {
    name: "Елена С.",
    mentions: "@elena_s",
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания. Идеально вписалась в сложную геометрию комнаты.",
    imgPath: "https://i.pravatar.cc/150?img=11",
  },
  {
    name: "Александр В.",
    mentions: "@alex_v",
    review: "Мебель Мир — это уровень, который сложно найти даже в Европе. Сделали роскошный кабинет из ореха. Все гости восхищаются. Спасибо команде!",
    imgPath: "https://i.pravatar.cc/150?img=13",
  },
  {
    name: "Мария и Иван",
    mentions: "@maria_ivan",
    review: "Отличный сервис на всех этапах: от первого 3D проекта до финальной уборки после монтажа. Очень довольны нашей новой мебелью в гостиной.",
    imgPath: "https://i.pravatar.cc/150?img=12",
  },
];
const socialImgs = [
  { name: "insta", imgPath: "images/insta.png" },
  { name: "fb", imgPath: "images/fb.png" },
  { name: "x", imgPath: "images/x.png" },
  { name: "linkedin", imgPath: "images/linkedin.png" },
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
