/* ===============================
   Данные товаров (единый источник)
   Чтобы добавить товар, добавьте объект в массив.
   =============================== */

const PRODUCTS = [
  {
    id: 'mouse',
    title: 'Игровая мышка',
    price: 1000,
    discountPercent: 10,
    inStock: true,
    image: 'image/mouse.jpg',
    imageSrcset: 'image/responsive/mouse-320.jpg 320w, image/responsive/mouse-640.jpg 640w, image/responsive/mouse-960.jpg 960w, image/mouse.jpg 1000w',
    category: 'accessories',
    popular: true,
    short: 'Отлично подходит для игроков!',
    description:
      'Проводная игровая мышка с оптическим сенсором и RGB-подсветкой. ' +
      'Шесть программируемых кнопок и вес 70 г делают её удобной ' +
      'для долгих игровых сессий.',
    specs: {
      'Тип подключения': 'Проводная (USB)',
      'Тип сенсора': 'Оптический',
      'Макс. DPI': '1600',
      'Количество кнопок': '6',
      'Колесо прокрутки': 'Есть',
      'Вес': '70 г',
      'Подсветка': 'RGB',
      'Совместимость': 'Windows, macOS, Linux'
    }
  },
  {
    id: 'rtx5090',
    title: 'Видеокарта RTX 5090',
    price: 100500,
    discountPercent: 0,
    inStock: true,
    image: 'image/RTX5090.jpg',
    imageSrcset: 'image/responsive/RTX5090-320.jpg 320w, image/responsive/RTX5090-640.jpg 640w, image/responsive/RTX5090-960.jpg 960w, image/RTX5090.jpg 1024w',
    category: 'components',
    popular: true,
    isNew: true,
    short:
      'Флагманская видеокарта NVIDIA на архитектуре Blackwell, предназначенная для 4K-гейминга, трассировки лучей и задач ИИ.',
    description:
      'Флагманская видеокарта NVIDIA на архитектуре Blackwell. ' +
      'Рассчитана на 4K-гейминг, трассировку лучей и задачи искусственного ' +
      'интеллекта. Для стабильной работы нужен мощный блок питания.',
    specs: {
      'Производитель': 'NVIDIA',
      'Архитектура': 'Blackwell',
      'Память': '32 ГБ GDDR7',
      'Интерфейс': 'PCIe 5.0',
      'TDP': '450 Вт',
      'Рекомендуемый БП': '1000 Вт',
      'Гарантия': '3 года'
    }
  },
  {
    id: 'wifi-adapter',
    title: 'Wi-Fi адаптер',
    price: 2000,
    discountPercent: 0,
    inStock: true,
    image: 'image/WifiAdapter.jpg',
    imageSrcset: 'image/responsive/WifiAdapter-320.jpg 320w, image/WifiAdapter.jpg 447w',
    category: 'network',
    short: 'Для хорошей передачи wifi.',
    description:
      'USB-адаптер со стандартом Wi-Fi 6 для стабильного соединения ' +
      'в двух диапазонах. Съёмная внешняя антенна помогает улучшить приём.',
    specs: {
      'Интерфейс': 'USB 3.0',
      'Стандарт': 'Wi-Fi 6 (802.11ax)',
      'Скорость': 'до 1800 Мбит/с',
      'Диапазоны': '2.4 ГГц + 5 ГГц',
      'Антенна': 'Внешняя, съёмная'
    }
  },
  {
    id: 'flipper',
    title: 'Flipper Zero',
    price: 15000,
    discountPercent: 0,
    inStock: false,
    image: 'image/flipper.jpg',
    imageSrcset: 'image/responsive/flipper-320.jpg 320w, image/responsive/flipper-640.jpg 640w, image/responsive/flipper-960.jpg 960w, image/flipper.jpg 1024w',
    category: 'devices',
    popular: true,
    isNew: true,
    short: 'Карманный мультитул для изучения радиопротоколов и своих устройств.',
    description:
      'Компактное устройство для изучения и тестирования беспроводных ' +
      'технологий: RFID, NFC, инфракрасных и радиосигналов. Подходит, ' +
      'чтобы разобраться, как работают метки, пульты и умные устройства, ' +
      'и проверить защиту собственного оборудования.',
    specs: {
      'Радиомодуль': 'Sub-GHz, 300–928 МГц',
      'RFID': '125 кГц',
      'NFC': '13,56 МГц',
      'Bluetooth': 'Bluetooth LE 5.0',
      'Инфракрасный порт': 'Приём и передача',
      'Дисплей': '1,4" монохромный',
      'Аккумулятор': '2000 мА·ч',
      'Хранилище': 'Слот microSD',
      'Разъёмы': 'USB-C, GPIO'
    }
  },
  {
    id: 'router',
    title: 'Wi-Fi роутер',
    price: 6500,
    discountPercent: 0,
    inStock: true,
    image: 'image/router.jpg',
    imageSrcset: 'image/responsive/router-320.jpg 320w, image/responsive/router-640.jpg 640w, image/responsive/router-960.jpg 960w, image/router.jpg 1724w',
    category: 'network',
    popular: true,
    short: 'Двухдиапазонный роутер Wi-Fi 6 для стабильного интернета дома и в офисе.',
    description:
      'Двухдиапазонный роутер стандарта Wi-Fi 6 для дома и небольшого офиса. ' +
      'Обеспечивает стабильное соединение для нескольких устройств одновременно, ' +
      'поддерживает гостевую сеть и родительский контроль.',
    specs: {
      'Стандарт': 'Wi-Fi 6 (802.11ax)',
      'Скорость': 'до 3000 Мбит/с',
      'Диапазоны': '2.4 ГГц + 5 ГГц',
      'Порты LAN': '4 × 1 Гбит/с',
      'Порт WAN': '1 × 1 Гбит/с',
      'USB': 'USB 3.0',
      'Антенны': '4 внешние',
      'Безопасность': 'WPA3'
    }
  },
  {
    id: 'laptop',
    title: 'Ноутбук',
    price: 75000,
    discountPercent: 0,
    inStock: true,
    image: 'image/laptop.jpg',
    imageSrcset: 'image/responsive/laptop-320.jpg 320w, image/laptop.jpg 474w',
    category: 'devices',
    short: 'Производительный ноутбук для учёбы, работы и игр.',
    description:
      'Ноутбук с яркой IPS-матрицей, быстрым SSD и достаточным запасом ' +
      'оперативной памяти для учёбы, работы и современных игр. ' +
      'Лёгкий корпус удобно носить с собой.',
    specs: {
      'Экран': '15,6" IPS, 1920×1080, 144 Гц',
      'Процессор': '8 ядер, до 4,7 ГГц',
      'Оперативная память': '16 ГБ DDR5',
      'Накопитель': '512 ГБ SSD NVMe',
      'Видеокарта': 'Дискретная, 6 ГБ',
      'Аккумулятор': '60 Вт·ч',
      'Вес': '1,8 кг',
      'Операционная система': 'Windows 11'
    }
  },

  {
    id: 'iphone-15',
    title: 'iPhone 15',
    price: 120000,
    discountPercent: 0,
    inStock: true,
    image: 'image/iphone.jpg',
    imageSrcset: 'image/responsive/iphone-320.jpg 320w, image/iphone.jpg 517w',
    category: 'devices',
    isNew: true,
    short: 'Флагманский смартфон Apple с улучшенной камерой и производительностью.',
    description:
      'iPhone 15 оснащён новым процессором A17 Bionic, улучшенной камерой ' +
      'с поддержкой ночного режима и дисплеем Super Retina XDR. ' +
      'Поддерживает 5G и имеет увеличенное время автономной работы.',
    specs: {
      'Экран': '6,1" Super Retina XDR, 2532×1170',
      'Процессор': 'A17 Bionic',
      'Оперативная память': '6 ГБ',
      'Накопитель': '128/256/512 ГБ',
      'Камера': 'Основная 48 МП, фронтальная 12 МП',
      'Аккумулятор': 'До 20 часов воспроизведения видео',
      'Вес': '174 г',
      'Операционная система': 'iOS 17'
    }
  },

  {
    id: 'ethernet-cable',
    title: 'Ethernet-кабель',
    price: 1000,
    discountPercent: 0,
    inStock: true,
    image: 'image/Ethernet.jpg',
    imageSrcset: 'image/responsive/Ethernet-320.jpg 320w, image/responsive/Ethernet-640.jpg 640w, image/responsive/Ethernet-960.jpg 960w, image/Ethernet.jpg 1000w',
    category: 'network',
    short: 'Качественный Ethernet-кабель для подключения устройств к сети.',
    description:
      'Качественный Ethernet-кабель для подключения устройств к сети. ' +
      'Обеспечивает стабильное соединение и высокую скорость передачи данных.',
    specs: {
      'Длина': '1 м',
      'Тип': 'Cat 6',
      'Сечение': '0,5 мм²'
    }
  },

  {
    id: 'flash-drive-64gb',
    title: 'Флеш-накопитель',
    price: 1500,
    discountPercent: 0,
    inStock: true,
    image: 'image/flash_drive.jpg',
    imageSrcset: 'image/responsive/flash_drive-320.jpg 320w, image/flash_drive.jpg 600w',
    category: 'storage',
    short: '64 ГБ флеш-накопитель для хранения данных.',
    description:
      'Флеш-накопитель объёмом 64 ГБ для хранения данных. ' +
      'Обеспечивает высокую скорость передачи данных и надёжную работу.',
    specs: {
      'Объём': '64 ГБ',
      'Скорость чтения': '100 МБ/с',
      'Скорость записи': '50 МБ/с'
    }
  }
];

function getProductDiscountPercent(product) {
  const discountPercent = product.discountPercent;
  if (!Number.isFinite(discountPercent) || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError('Скидка должна быть числом от 0 до 100.');
  }
  return discountPercent;
}

function getProductFinalPrice(product) {
  if (!Number.isFinite(product.price) || product.price < 0) {
    throw new RangeError('Цена товара должна быть неотрицательным числом.');
  }
  return Math.round(product.price * (100 - getProductDiscountPercent(product)) / 100);
}

function formatPrice(price) {
  if (!Number.isFinite(price) || price < 0) {
    throw new RangeError('Цена должна быть неотрицательным числом.');
  }
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    maximumFractionDigits: 0
  }).format(price);
}

function isProductAvailable(product) {
  return product.inStock === true;
}

function createShortDescription(product, maxLength) {
  const text = product.short || product.description;
  const limit = maxLength === undefined ? 120 : maxLength;
  if (typeof text !== 'string' || !Number.isInteger(limit) || limit < 1) {
    throw new TypeError('Нужно указать описание и положительную целую длину.');
  }

  const normalized = text.trim().replace(/\s+/g, ' ');
  if (normalized.length <= limit) return normalized;

  const excerpt = normalized.slice(0, limit - 1);
  const lastSpace = excerpt.lastIndexOf(' ');
  return (lastSpace > 0 ? excerpt.slice(0, lastSpace) : excerpt).trimEnd() + '…';
}

function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLocaleLowerCase('ru-RU');
  if (!normalizedQuery) return products;

  return products.filter(function (product) {
    return [product.title, product.short, product.description]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase('ru-RU')
      .includes(normalizedQuery);
  });
}

function filterProducts(products, filters) {
  return products.filter(function (product) {
    const price = getProductFinalPrice(product);
    return (!filters.category || product.category === filters.category) &&
      (filters.minPrice === null || filters.minPrice === undefined || price >= filters.minPrice) &&
      (filters.maxPrice === null || filters.maxPrice === undefined || price <= filters.maxPrice) &&
      (!filters.popularOnly || product.popular) &&
      (!filters.newOnly || product.isNew);
  });
}

function sortProducts(products, sortBy) {
  return products.slice().sort(function (a, b) {
    if (sortBy === 'price-asc') return getProductFinalPrice(a) - getProductFinalPrice(b);
    if (sortBy === 'price-desc') return getProductFinalPrice(b) - getProductFinalPrice(a);
    if (sortBy === 'title') return a.title.localeCompare(b.title, 'ru');
    return 0;
  });
}

function findProductById(products, id) {
  return products.find(function (product) { return product.id === id; });
}

function countCartItems(cart) {
  return cart.reduce(function (total, item) { return total + item.quantity; }, 0);
}

function calculateCartTotal(cart, products) {
  return cart.reduce(function (total, item) {
    const product = findProductById(products, item.id);
    if (!product || !isProductAvailable(product)) return total;
    return total + getProductFinalPrice(product) * item.quantity;
  }, 0);
}

function addProductToCart(cart, product) {
  if (!isProductAvailable(product)) return cart;

  const existingItem = cart.find(function (item) { return item.id === product.id; });
  if (existingItem) {
    return cart.map(function (item) {
      return item.id === product.id
        ? Object.assign({}, item, { quantity: item.quantity + 1 })
        : item;
    });
  }
  return cart.concat({ id: product.id, quantity: 1 });
}

function validateOrderForm(form) {
  const errors = {};
  const name = String(form.name || '').trim();
  const email = String(form.email || '').trim();
  const phone = String(form.phone || '').trim();

  if (name.length < 2) errors.name = 'Укажите имя (не менее 2 символов).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Укажите корректный e-mail.';
  }
  if (!/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(phone)) {
    errors.phone = 'Используйте формат +7 (900) 000-00-00.';
  }
  if (!form.topic) errors.topic = 'Выберите тему заявки.';
  if (!form.agreement) errors.agreement = 'Необходимо согласие на обработку данных.';
  return errors;
}

if (typeof window !== 'undefined') {
  console.log('Результаты функций для товаров:');
  console.table(PRODUCTS.map(function (product) {
    return {
      'Товар': product.title,
      'Цена': formatPrice(product.price),
      'Скидка, %': getProductDiscountPercent(product),
      'Цена со скидкой': formatPrice(getProductFinalPrice(product)),
      'В наличии': isProductAvailable(product),
      'Краткое описание': createShortDescription(product)
    };
  }));
}

/* ===============================
   Примеры отзывов по id товара.
   Отзывы, которые оставляют посетители, хранятся в localStorage браузера.
   =============================== */

const REVIEWS = {
  'mouse': [
  ],
  'rtx5090': [
  ],
  'wifi-adapter': [
  ],
  'flipper': [
  ],
  'router': [
  ],
  'laptop': [
  ],
  'iphone-15': [
  ],
  'ethernet-cable': [
  ],
  'flash-drive-64gb': [
  ]
};

export {
  PRODUCTS,
  REVIEWS,
  getProductDiscountPercent,
  getProductFinalPrice,
  formatPrice,
  isProductAvailable,
  createShortDescription,
  searchProducts,
  filterProducts,
  sortProducts,
  findProductById,
  countCartItems,
  calculateCartTotal,
  addProductToCart,
  validateOrderForm
};
