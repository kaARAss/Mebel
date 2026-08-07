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
  { text: "Качество", imgPath: `${import.meta.env.BASE_URL}media/images/ideas.svg` },
  { text: "Дизайн", imgPath: `${import.meta.env.BASE_URL}media/images/concepts.svg` },
  { text: "Материалы", imgPath: `${import.meta.env.BASE_URL}media/images/designs.svg` },
  { text: "Интерьер", imgPath: `${import.meta.env.BASE_URL}media/images/code.svg` },
  { text: "Качество", imgPath: `${import.meta.env.BASE_URL}media/images/ideas.svg` },
  { text: "Дизайн", imgPath: `${import.meta.env.BASE_URL}media/images/concepts.svg` },
  { text: "Материалы", imgPath: `${import.meta.env.BASE_URL}media/images/designs.svg` },
  { text: "Интерьер", imgPath: `${import.meta.env.BASE_URL}media/images/code.svg` },
];
const counterItems = [
  { value: 15, suffix: "+", label: "Лет на рынке" },
  { value: 500, suffix: "+", label: "Довольных клиентов" },
  { value: 300, suffix: "+", label: "Реализованных проектов" },
  { value: 10, suffix: "лет", label: "Гарантии на фурнитуру" },
];
const logoIconsList = [
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-1.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-2.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-3.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-4.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-5.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-6.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-7.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-8.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-9.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-10.svg` },
  { imgPath: `${import.meta.env.BASE_URL}media/svgs/company-logo-11.svg` },
];
const abilities = [
  {
    imgPath: `${import.meta.env.BASE_URL}media/svgs/seo.svg`,
    title: "Безупречное качество",
    desc: "Мы используем только премиальные материалы и австрийскую фурнитуру Blum для идеальной работы мебели.",
  },
  {
    imgPath: `${import.meta.env.BASE_URL}media/svgs/chat.svg`,
    title: "Прозрачная коммуникация",
    desc: "Держим вас в курсе на каждом этапе, от 3D-проекта до финального монтажа.",
  },
  {
    imgPath: `${import.meta.env.BASE_URL}media/svgs/time.svg`,
    title: "Точно в срок",
    desc: "Строго соблюдаем сроки производства, гарантируя готовность вашего интерьера вовремя.",
  },
];
const techStackImgs = [
  { name: "Шпон Ореха", imgPath: `${import.meta.env.BASE_URL}media/images/project1.webp` },
  { name: "Мрамор Calacatta", imgPath: `${import.meta.env.BASE_URL}media/images/project2.webp` },
  { name: "МДФ Эмаль", imgPath: `${import.meta.env.BASE_URL}media/images/project3.webp` },
  { name: "Закаленное стекло", imgPath: `${import.meta.env.BASE_URL}media/images/exp1.webp` },
  { name: "Латунь", imgPath: `${import.meta.env.BASE_URL}media/images/exp2.webp` },
];
const techStackIcons = [
  { name: "React Developer", modelPath: `${import.meta.env.BASE_URL}media/models/react_logo-transformed.glb`, scale: 1, rotation: [0, 0, 0] },
  { name: "Python Developer", modelPath: `${import.meta.env.BASE_URL}media/models/python-transformed.glb`, scale: 0.8, rotation: [0, 0, 0] },
  { name: "Backend Developer", modelPath: `${import.meta.env.BASE_URL}media/models/node-transformed.glb`, scale: 5, rotation: [0, -Math.PI / 2, 0] },
  { name: "Interactive Developer", modelPath: `${import.meta.env.BASE_URL}media/models/three.js-transformed.glb`, scale: 0.05, rotation: [0, 0, 0] },
  { name: "Project Manager", modelPath: `${import.meta.env.BASE_URL}media/models/git-svg-transformed.glb`, scale: 0.05, rotation: [0, -Math.PI / 4, 0] },
];
const expCards = [
  {
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания.",
    imgPath: `${import.meta.env.BASE_URL}media/images/exp1.webp`,
    logoPath: `${import.meta.env.BASE_URL}media/svgs/logo1.svg`,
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
    imgPath: `${import.meta.env.BASE_URL}media/images/exp2.webp`,
    logoPath: `${import.meta.env.BASE_URL}media/svgs/logo2.svg`,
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
    imgPath: `${import.meta.env.BASE_URL}media/images/exp3.webp`,
    logoPath: `${import.meta.env.BASE_URL}media/svgs/logo3.svg`,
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
  { name: "logo1", imgPath: `${import.meta.env.BASE_URL}media/svgs/logo1.svg` },
  { name: "logo2", imgPath: `${import.meta.env.BASE_URL}media/svgs/logo2.svg` },
  { name: "logo3", imgPath: `${import.meta.env.BASE_URL}media/svgs/logo3.svg` },
];
const testimonials = [
  {
    name: "Елена С.",
    mentions: "@elena_s",
    review: "Заказали гардеробную в загородный дом. Качество материалов и точность сборки превзошли все ожидания. Идеально вписалась в сложную геометрию комнаты.",
    imgPath: `${import.meta.env.BASE_URL}media/images/client1.webp`,
  },
  {
    name: "Александр В.",
    mentions: "@alex_v",
    review: "Мебель Мир — это уровень, который сложно найти даже в Европе. Сделали роскошный кабинет из ореха. Все гости восхищаются. Спасибо команде!",
    imgPath: `${import.meta.env.BASE_URL}media/images/client3.webp`,
  },
  {
    name: "Мария и Иван",
    mentions: "@maria_ivan",
    review: "Отличный сервис на всех этапах: от первого 3D проекта до финальной уборки после монтажа. Очень довольны нашей новой мебелью в гостиной.",
    imgPath: `${import.meta.env.BASE_URL}media/images/client2.webp`,
  },
];
const socialImgs = [
  { name: "insta", imgPath: `${import.meta.env.BASE_URL}media/svgs/insta.svg` },
  { name: "fb", imgPath: `${import.meta.env.BASE_URL}media/svgs/fb.svg` },
  { name: "x", imgPath: `${import.meta.env.BASE_URL}media/svgs/x.svg` },
  { name: "linkedin", imgPath: `${import.meta.env.BASE_URL}media/svgs/linkedin.svg` },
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
