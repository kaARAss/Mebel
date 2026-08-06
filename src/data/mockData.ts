import { Product, Hotspot } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'ethereal-marble-island',
    title: 'Эфирный Мраморный Остров',
    subtitle: 'Ethereal Marble Monolith Kitchen',
    category: 'kitchen',
    materialTag: 'marble',
    startingPriceUsd: 45000,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=85',
    ],
    description: 'Цельный остров из итальянского мрамора Calacatta Gold с фасадной консолью из мореного тёмного ореха. Потайная фурнитура и интегрированная подсвечиваемая ниша для сервировки.',
    specifications: {
      materials: 'Мрамор Calacatta Gold, Тёмный американский орех',
      hardware: 'Матовая графитовая латунь (Blum Legrabox custom edition)',
      lighting: 'Встроенный теплый LED 2700K в скрытом пазу',
      dimensions: '3800 × 1200 × 910 мм (Индивидуальные размеры)',
      productionTime: '8-10 недель',
    },
  },
  {
    id: 'smoked-oak-monolith',
    title: 'Монолит из Дымчатого Дуба',
    subtitle: 'Smoked Oak Monolith Suite',
    category: 'kitchen',
    materialTag: 'wood',
    startingPriceUsd: 32000,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1556912172-45b7abe8f7e1?auto=format&fit=crop&w=1600&q=85',
    ],
    description: 'Минималистичный кухонный ансамбль из глухого дымчатого дуба с глубокой матовой обработкой и скрытыми интегрированными ручками. Остров дополнен массивной столешницей из черного кварцита.',
    specifications: {
      materials: 'Дымчатый дуб, Чёрный матовый кварцит',
      hardware: 'Анодированный чёрный алюминий, система Push-to-Open',
      lighting: 'Линейные рассеиватели 3000K',
      dimensions: '3200 × 1100 × 900 мм',
      productionTime: '6-8 недель',
    },
  },
  {
    id: 'linear-steel-precision',
    title: 'Линейная Стальная Точность',
    subtitle: 'Linear Architectural Steel Suite',
    category: 'kitchen',
    materialTag: 'steel',
    startingPriceUsd: 58000,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
    ],
    description: 'Индустриальная элегантность из шлифованной архитектурной стали с бесшовной сваркой. Безупречная гигиеничность и встроенный кулинарный модуль шеф-повара.',
    specifications: {
      materials: 'Нержавеющая сталь AISI 316, Вороненый металл',
      hardware: 'Промышленная фурнитура с микролифтом',
      lighting: 'Направляемый спотовый свет 4000K',
      dimensions: '4200 × 1250 × 920 мм',
      productionTime: '10-12 недель',
    },
  },
  {
    id: 'calacatta-dark-walnut-suite',
    title: 'Калакатта и Тёмный Орех',
    subtitle: 'Calacatta & Dark Walnut Executive Suite',
    category: 'kitchen',
    materialTag: 'marble',
    startingPriceUsd: 62000,
    image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=85',
    ],
    description: 'Сочетание мраморной кухонной стены с интегрированным винным шкафом и глубоким фасадом из американского ореха. Эксклюзивное исполнение для резиденций премиум-класса.',
    specifications: {
      materials: 'Американский орех, Мрамор Calacatta Arabescato',
      hardware: 'Латунь с эффектом состаренной патины',
      lighting: 'Двухзонная подсветка с регулировкой спектра',
      dimensions: '5000 × 700 × 2700 мм (Стеновой блок)',
      productionTime: '10-12 недель',
    },
  },
  {
    id: 'bespoke-walnut-wardrobe',
    title: 'Гардеробная AESTHETICA Bespoke',
    subtitle: 'Bespoke Dark Walnut Walk-In Suite',
    category: 'wardrobe',
    materialTag: 'wood',
    startingPriceUsd: 25000,
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1558882224-dda166733046?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1600&q=85',
    ],
    description: 'Архитектурный подход к личному хранению. Разработано с тщательной точностью, предлагая роскошь пространства и бескомпромиссную ясность.',
    specifications: {
      materials: 'Темный ореховый шпон, Закаленное бронзовое стекло',
      hardware: 'Матовая графитовая латунь',
      lighting: 'Встроенный теплый LED 2700K в каждом модуле',
      dimensions: 'Изготавливается под геометрический план помещения',
      productionTime: '6-8 недель',
    },
  },
  {
    id: 'architectural-living-suite',
    title: 'Архитектурная Гостиная Консоль',
    subtitle: 'Architectural Media Suite',
    category: 'living',
    materialTag: 'wood',
    startingPriceUsd: 18000,
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=85',
    ],
    description: 'Подвесная медиа-консоль из шпона ореха со встроенным биокамином и каменным постаментом из сатинированного травертина.',
    specifications: {
      materials: 'Шпон ореха, Натуральный травертин',
      hardware: 'Скрытые немецкие направляющие с доводчиками',
      lighting: 'Теплая контурная подножная подсветка',
      dimensions: '3600 × 500 × 450 мм',
      productionTime: '5-7 недель',
    },
  }
];

export const PHILOSOPHY_HOTSPOTS: Hotspot[] = [
  {
    id: 'hotspot-walnut',
    title: 'American Walnut',
    materialType: 'ДЕРЕВО',
    description: 'Селективный американский орех глубокой прокраски с выразительным природным рисунком прожилок и бархатистым шелковисто-матовым покрытием.',
    xPercent: 32,
    yPercent: 48,
  },
  {
    id: 'hotspot-marble',
    title: 'Calacatta Marble',
    materialType: 'МРАМОР',
    description: 'Итальянский мрамор ручного отбора с неповторимой структурой серых и золотистых жил. Полированная водоотталкивающая обработка.',
    xPercent: 68,
    yPercent: 38,
  },
  {
    id: 'hotspot-steel',
    title: 'Architectural Steel',
    materialType: 'СТАЛЬ',
    description: 'Матовая графитовая латунь и архитектурная сталь прецизионной фрезеровки для петель, фасадов и световых акцентов.',
    xPercent: 52,
    yPercent: 72,
  },
];

export const SHOWROOM_LOCATIONS = [
  {
    city: 'Москва',
    address: 'Кутузовский проспект, 36, стр. 2 (Флагманский шоурум)',
    phone: '+7 (495) 820-00-11',
    hours: 'Пн-Вс: 10:00 - 21:00 (по предварительной записи)',
  },
  {
    city: 'Дубай',
    address: 'DIFC, Gate Precinct Building 4, Level 2',
    phone: '+971 4 580 9900',
    hours: 'Mon-Sat: 10:00 - 20:00',
  },
  {
    city: 'Милан',
    address: 'Via Montenapoleone, 18, 20121 Milano MI',
    phone: '+39 02 7600 4433',
    hours: 'Lun-Sab: 10:00 - 19:00',
  }
];
