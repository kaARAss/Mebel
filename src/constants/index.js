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
  { text: "Качество", imgPath: `${import.meta.env.BASE_URL}images/ideas.svg` },
  { text: "Дизайн", imgPath: `${import.meta.env.BASE_URL}images/concepts.svg` },
  { text: "Материалы", imgPath: `${import.meta.env.BASE_URL}images/designs.svg` },
  { text: "Интерьер", imgPath: `${import.meta.env.BASE_URL}images/code.svg` },
  { text: "Качество", imgPath: `${import.meta.env.BASE_URL}images/ideas.svg` },
  { text: "Дизайн", imgPath: `${import.meta.env.BASE_URL}images/concepts.svg` },
  { text: "Материалы", imgPath: `${import.meta.env.BASE_URL}images/designs.svg` },
  { text: "Интерьер", imgPath: `${import.meta.env.BASE_URL}images/code.svg` },
];
const counterItems = [
  { value: 15, suffix: "+", label: "Лет на рынке" },
  { value: 500, suffix: "+", label: "Довольных клиентов" },
  { value: 300, suffix: "+", label: "Реализованных проектов" },
  { value: 10, suffix: "лет", label: "Гарантии на фурнитуру" },
];
const logoIconsList = [
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-1.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-2.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-3.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-4.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-5.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-6.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-7.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-8.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-9.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-10.png` },
  { imgPath: `${import.meta.env.BASE_URL}images/logos/company-logo-11.png` },
];
const abilities = [
  {
    imgPath: `${import.meta.env.BASE_URL}images/seo.png`,
    title: "Безупречное качество",
    desc: "Мы используем только премиальные материалы и австрийскую фурнитуру Blum для идеальной работы мебели.",
  },
  {
    imgPath: `${import.meta.env.BASE_URL}images/chat.png`,
    title: "Прозрачная коммуникация",
    desc: "Держим вас в курсе на каждом этапе, от 3D-проекта до финального монтажа.",
  },
  {
    imgPath: `${import.meta.env.BASE_URL}images/time.png`,
    title: "Точно в срок",
    desc: "Строго соблюдаем сроки производства, гарантируя готовность вашего интерьера вовремя.",
  },
];
const techStackImgs = [
  { name: "Шпон Ореха", imgPath: `${import.meta.env.BASE_URL}images/project1.jpg` },
  { name: "Мрамор Calacatta", imgPath: `${import.meta.env.BASE_URL}images/project2.jpg` },
  { name: "МДФ Эмаль", imgPath: `${import.meta.env.BASE_URL}images/project3.jpg` },
  { name: "Закаленное стекло", imgPath: `${import.meta.env.BASE_URL}images/exp1.png` },
  { name: "Латунь", imgPath: `${import.meta.env.BASE_URL}images/exp2.png` },
];
const techStackIcons = [
  { name: "React Developer", modelPath: `${import.meta.env.BASE_URL}models/react_logo-transformed.glb`, scale: 1, rotation: [0, 0, 0] },
  { name: "Python Developer", modelPath: `${import.meta.env.BASE_URL}models/python-transformed.glb`, scale: 0.8, rotation: [0, 0, 0] },
  { name: "Backend Developer", modelPath: `${import.meta.env.BASE_URL}models/node-transformed.glb`, scale: 5, rotation: [0, -Math.PI / 2, 0] },
  { name: "Interactive Developer", modelPath: `${import.meta.env.BASE_URL}models/three.js-transformed.glb`, scale: 0.05, rotation: [0, 0, 0] },
  { name: "Project Manager", modelPath: `${import.meta.env.BASE_URL}models/git-svg-transformed.glb`, scale: 0.05, rotation: [0, -Math.PI / 4, 0] },
];
const expCards = [
  {
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания.",
    imgPath: `${import.meta.env.BASE_URL}images/exp1.png`,
    logoPath: `${import.meta.env.BASE_URL}images/logo1.png`,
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
    imgPath: `${import.meta.env.BASE_URL}images/exp2.png`,
    logoPath: `${import.meta.env.BASE_URL}images/logo2.png`,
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
    imgPath: `${import.meta.env.BASE_URL}images/exp3.png`,
    logoPath: `${import.meta.env.BASE_URL}images/logo3.png`,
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
  { name: "logo1", imgPath: `${import.meta.env.BASE_URL}images/logo1.png` },
  { name: "logo2", imgPath: `${import.meta.env.BASE_URL}images/logo2.png` },
  { name: "logo3", imgPath: `${import.meta.env.BASE_URL}images/logo3.png` },
];
const testimonials = [
  {
    name: "Елена С.",
    mentions: "@elena_s",
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания. Идеально вписалась в сложную геометрию комнаты.",
    imgPath: `${import.meta.env.BASE_URL}images/client1.png`,
  },
  {
    name: "Александр В.",
    mentions: "@alex_v",
    review: "Мебель Мир — это уровень, который сложно найти даже в Европе. Сделали роскошный кабинет из ореха. Все гости восхищаются. Спасибо команде!",
    imgPath: `${import.meta.env.BASE_URL}images/client3.png`,
  },
  {
    name: "Мария и Иван",
    mentions: "@maria_ivan",
    review: "Отличный сервис на всех этапах: от первого 3D проекта до финальной уборки после монтажа. Очень довольны нашей новой мебелью в гостиной.",
    imgPath: `${import.meta.env.BASE_URL}images/client2.png`,
  },
];
const socialImgs = [
  { name: "insta", imgPath: `${import.meta.env.BASE_URL}images/insta.png` },
  { name: "fb", imgPath: `${import.meta.env.BASE_URL}images/fb.png` },
  { name: "x", imgPath: `${import.meta.env.BASE_URL}images/x.png` },
  { name: "linkedin", imgPath: `${import.meta.env.BASE_URL}images/linkedin.png` },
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
