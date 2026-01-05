const myproducts = [
  {
    id: 1,
    name: "Boat Rockerz 133",
    price: 20,
    discount: "60%",
    color: "#E9F7EF",
    img: "./img/naushnik1.png",
    reviews: 75,
    rating: 5,
    saveColor: "#27AE60",
    category: "headphones",
    description: "Удобные беспроводные наушники с мощным звуком и длительным временем работы.",
    features: [
      "📶 Bluetooth 5.0",
      "🔋 До 30 часов работы",
      "⚡ Быстрая зарядка",
      "🎧 Легкий вес"
    ]
  },
  {
    id: 2,
    name: "Boat kerz 234",
    price: 40,
    discount: "50%",
    color: "#E8F6F3",
    img: "./img/naushnik2.png",
    reviews: 65,
    rating: 4,
    saveColor: "#1ABC9C",
    category: "headphones",
    description: "Современные наушники с чистым звуком и эргономичным дизайном.",
    features: [
      "🔇 Шумоподавление",
      "💧 Водозащита IPX5",
      "🎧 Удобные амбушюры"
    ]
  },
  {
    id: 3,
    name: "Boat Rockerz 323",
    price: 30,
    discount: "40%",
    color: "#F4ECF7",
    img: "./img/naushnik3.png",
    reviews: 90,
    rating: 5,
    saveColor: "#8E44AD",
    category: "headphones",
    description: "Отличное качество звука и прочная конструкция. Идеальны для спорта и поездок.",
    features: [
      "📶 Bluetooth 5.2",
      "🎙️ Микрофон с шумоподавлением",
      "🔋 До 25 часов автономности"
    ]
  },
  {
    id: 4,
    name: "Rolex Chrono",
    price: 120,
    discount: "20%",
    color: "#FDEDEC",
    img: "./img/rolex.png",
    reviews: 220,
    rating: 5,
    saveColor: "#E74C3C",
    category: "watches",
    description: "Элегантные часы премиум-класса для истинных ценителей роскоши.",
    features: [
      "⛓️ Корпус из нержавеющей стали",
      "💧 Водонепроницаемость 100 м",
      "⌚ Швейцарский механизм"
    ]
  },
  {
    id: 5,
    name: "Apple Watch SE",
    price: 250,
    discount: "15%",
    color: "#EBF5FB",
    img: "./img/applewatch.png",
    reviews: 220,
    rating: 5,
    saveColor: "#3498DB",
    category: "watches",
    description: "Умные часы Apple с мониторингом здоровья и стильным дизайном.",
    features: [
      "❤️ Пульсометр",
      "📍 GPS",
      "🌙 Мониторинг сна",
      "💧 Водозащита 50 м"
    ]
  },
  {
    id: 6,
    name: "Casio F-91W",
    price: 100,
    discount: "10%",
    color: "#EBF5FB",
    img: "./img/casio.png",
    reviews: 200,
    rating: 5,
    saveColor: "#3498DB",
    category: "watches",
    description: "Легендарные часы Casio с минималистичным дизайном и прочным корпусом.",
    features: [
      "💡 Подсветка",
      "⏰ Будильник",
      "💧 Водонепроницаемость",
      "🔋 Батарея на 7 лет"
    ]
  }
];

const productairpods = [
  {
    id: 1,
    name: "AirPods Pro",
    price: 45.99,
    img: "./img/airpod1.png",
    description: "Мощные беспроводные наушники с активным шумоподавлением и кристально чистым звуком.",
    features: [
      "🔋 До 24 часов работы",
      "🎧 Активное шумоподавление",
      "💧 Защита от влаги IPX4",
      "⚡ Быстрая зарядка за 15 мин"
    ]
  },
  {
    id: 2,
    name: "AirPods 3rd Gen",
    price: 45.99,
    img: "./img/airpod2.png",
    description: "Комфортная посадка, богатый бас и поддержка пространственного звука.",
    features: [
      "🎵 Пространственный звук",
      "🔋 6 часов автономности",
      "🎙️ Улучшенные микрофоны",
      "💡 Сенсорное управление"
    ]
  },
  {
    id: 3,
    name: "AirPods Max",
    price: 45.99,
    img: "./img/airpod3.png",
    description: "Премиальные наушники с мощными басами и идеальным балансом звука.",
    features: [
      "🎧 Студийное качество",
      "🧠 Чип Apple H1",
      "🎚️ Адаптивный эквалайзер",
      "🕶️ Алюминиевые амбушюры"
    ]
  }
];

const myproducts2 = [
  {
    id: 1,
    name: "Boat Rockerz 333",
    price: 20,
    discount: "60%",
    color: "#E9F7EF",
    img: "./img/earbud4.png",
    reviews: 75,
    rating: 5,
    saveColor: "#27AE60",
    category: "earbuds",
    description: "Беспроводные наушники с мощным басом и долгим временем работы.",
    features: [
      "📶 Bluetooth 5.2",
      "🔋 До 30 часов работы",
      "⚡ Быстрая зарядка — 10 мин = 3 часа музыки",
      "💧 Влагозащита IPX5",
      "📱 Совместимы с iOS и Android"
    ]
  },
  {
    id: 2,
    name: "Boat kerz 234",
    price: 40,
    discount: "50%",
    color: "#E8F6F3",
    img: "./img/naushnik2.png",
    reviews: 65,
    rating: 4,
    saveColor: "#1ABC9C",
    category: "earbuds",
    description: "Отличное звучание и быстрая зарядка. Идеально для спорта.",
    features: [
      "🎵 Улучшенный бас",
      "🔋 До 25 часов автономной работы",
      "💧 Влагозащита IPX4",
      "💡 Сенсорное управление",
      "🎙️ Микрофон с шумоподавлением"
    ]
  },
  {
    id: 3,
    name: "Boat Rockerz 233",
    price: 30,
    discount: "40%",
    color: "#F4ECF7",
    img: "./img/earbud5.png",
    reviews: 90,
    rating: 5,
    saveColor: "#8E44AD",
    category: "earbuds",
    description: "Компактные и лёгкие. Качественный микрофон и шумоподавление.",
    features: [
      "🔇 Шумоподавление ENC",
      "📶 Bluetooth 5.1",
      "🔋 До 28 часов работы",
      "🎤 Голосовой ассистент",
      "🎧 Комфортная посадка"
    ]
  },
  {
    id: 4,
    name: "Vivanco True",
    price: 120,
    discount: "20%",
    color: "#FDEDEC",
    img: "./img/earbud8.png",
    reviews: 220,
    rating: 5,
    saveColor: "#E74C3C",
    category: "wireless",
    description: "Беспроводные наушники Vivanco True с зарядным кейсом и временем работы до 24 часов.",
    features: [
      "🔋 До 8 часов + 16 часов от кейса",
      "📶 Bluetooth 5.3",
      "🔌 USB-C зарядка",
      "💡 Сенсорное управление",
      "🎧 Эргономичный лёгкий дизайн"
    ]
  },
  {
    id: 5,
    name: "Besnoow I53",
    price: 250,
    discount: "15%",
    color: "#EBF5FB",
    img: "./img/earbud7.png",
    reviews: 220,
    rating: 5,
    saveColor: "#3498DB",
    category: "wireless",
    description: "Hi-Fi звук, быстрая зарядка, до 40 часов работы без подзарядки.",
    features: [
      "🎵 Hi-Fi аудио 24-bit",
      "🎧 Поддержка aptX HD",
      "🔋 До 40 часов без подзарядки",
      "🔇 Гибридное шумоподавление",
      "💡 Футляр с LED-индикатором"
    ]
  },
  {
    id: 6,
    name: "Vivanco Lite",
    price: 100,
    discount: "10%",
    color: "#EBF5FB",
    img: "./img/earbud9.png",
    reviews: 200,
    rating: 5,
    saveColor: "#3498DB",
    category: "wireless",
    description: "Комфортные, лёгкие, идеальны для путешествий и звонков.",
    features: [
      "🔋 До 35 часов работы",
      "🎧 Гибкая конструкция",
      "💡 Сенсорное управление",
      "💧 Влагозащита IPX5",
      "📶 Bluetooth 5.2"
    ]
  },
  {
    id: 7,
    name: "Wired Bluthuse",
    price: 120,
    discount: "20%",
    color: "#FDEDEC",
    img: "./img/wired2.png",
    reviews: 220,
    rating: 5,
    saveColor: "#E74C3C",
    category: "wired",
    description: "Проводные наушники с глубоким басом и стильным дизайном.",
    features: [
      "🎧 40 мм драйверы",
      "🔌 Позолоченный штекер 3.5 мм",
      "👂 Эргономичная посадка",
      "📏 Длина кабеля 1.5 м",
      "📱 Совместимы с ПК и смартфонами"
    ]
  },
  {
    id: 8,
    name: "Wired Headphones",
    price: 250,
    discount: "15%",
    color: "#EBF5FB",
    img: "./img/wired1.png",
    reviews: 220,
    rating: 5,
    saveColor: "#3498DB",
    category: "wired",
    description: "Премиум качество звука, мягкие амбушюры, прочный кабель.",
    features: [
      "🎵 Неодимовые динамики",
      "🔌 Съёмный кабель",
      "⚙️ Регулируемое оголовье",
      "🎧 Поддержка Hi-Res Audio",
      "🎙️ Шумоподавляющий микрофон"
    ]
  },
  {
    id: 9,
    name: "Wired Batery",
    price: 100,
    discount: "10%",
    color: "#EBF5FB",
    img: "./img/wired3.png",
    reviews: 200,
    rating: 5,
    saveColor: "#3498DB",
    category: "wired",
    description: "Надёжные и мощные проводные наушники для повседневного использования.",
    features: [
      "🎧 Большие 50 мм драйверы",
      "🧵 Прочный плетёный кабель",
      "📱 Совместимы с любыми устройствами",
      "👂 Мягкие амбушюры",
      "📏 Регулируемая длина шнура"
    ]
  }
];

const productairpods2 = [
  {
    id: 1,
    name: "AirPods Pro (Red)",
    price: 45.99,
    img: "./img/redearbud2.png",
    imge: "./img/redearbud.png",
    category: "red",
    description: "🔥 Яркие красные AirPods Pro с активным шумоподавлением и мощным басом.",
    features: [
      "🎧 Активное шумоподавление",
      "🔋 До 24 часов работы",
      "💧 Защита от влаги IPX4",
      "⚡ Быстрая зарядка 15 мин = 3 часа",
      "🎙️ Кристально чистый звук"
    ]
  },
  {
    id: 2,
    name: "AirPods Pro (Yellow)",
    price: 45.99,
    img: "./img/redearbud2.png",
    imge: "./img/redearbud.png",
    category: "yellow",
    description: "🌞 Жизнерадостные жёлтые AirPods Pro с чистым звуком и долгой работой без подзарядки.",
    features: [
      "🎧 Активное шумоподавление",
      "🔋 До 24 часов работы",
      "💧 Защита от влаги IPX4",
      "⚡ Быстрая зарядка 15 мин = 3 часа",
      "🎙️ Кристально чистый звук"
    ]
  },
  {
    id: 3,
    name: "AirPods Pro (Blue)",
    price: 45.99,
    img: "./img/redearbud2.png",
    imge: "./img/redearbud.png",
    category: "blue",
    description: "🌊 Стильные синие AirPods Pro — чистый звук, комфорт и премиальное качество.",
    features: [
      "🎧 Активное шумоподавление",
      "🔋 До 24 часов работы",
      "💧 Защита от влаги IPX4",
      "⚡ Быстрая зарядка 15 мин = 3 часа",
      "🎙️ Кристально чистый звук"
    ]
  }
];
