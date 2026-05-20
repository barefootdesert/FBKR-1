const { nanoid } = require('nanoid');

// Начальный каталог музыкального магазина
const initialProducts = [
  {
    id: nanoid(6),
    name: 'Pink Floyd — The Dark Side of the Moon',
    artist: 'Pink Floyd',
    category: 'vinyl',
    description: 'Легендарный альбом 1973 года на виниловой пластинке 180 г, ремастеринг.',
    price: 4990,
    stock: 12,
    year: 1973,
    rating: 4.9,
    image: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Dark_Side_of_the_Moon.png'
  },
  {
    id: nanoid(6),
    name: 'Led Zeppelin IV',
    artist: 'Led Zeppelin',
    category: 'vinyl',
    description: 'Виниловое издание четвёртого студийного альбома Led Zeppelin.',
    price: 4490,
    stock: 8,
    year: 1971,
    rating: 4.8,
    image: 'https://upload.wikimedia.org/wikipedia/en/2/26/Led_Zeppelin_-_Led_Zeppelin_IV.jpg'
  },
  {
    id: nanoid(6),
    name: 'Кино — Группа крови',
    artist: 'Кино',
    category: 'vinyl',
    description: 'Переиздание культового альбома группы «Кино» на чёрном виниле.',
    price: 3290,
    stock: 20,
    year: 1988,
    rating: 5.0,
    image: 'https://upload.wikimedia.org/wikipedia/ru/9/9c/Gruppa_Krovi.jpg'
  },
  {
    id: nanoid(6),
    name: 'Nirvana — Nevermind (CD)',
    artist: 'Nirvana',
    category: 'cd',
    description: 'Юбилейное издание Nevermind на CD с расширенным буклетом.',
    price: 1290,
    stock: 35,
    year: 1991,
    rating: 4.8,
    image: 'https://upload.wikimedia.org/wikipedia/en/b/b7/NirvanaNevermindalbumcover.jpg'
  },
  {
    id: nanoid(6),
    name: 'Daft Punk — Random Access Memories (CD)',
    artist: 'Daft Punk',
    category: 'cd',
    description: 'Альбом 2013 года в формате Audio CD, оригинальная полиграфия.',
    price: 1490,
    stock: 25,
    year: 2013,
    rating: 4.7,
    image: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Random_Access_Memories.jpg'
  },
  {
    id: nanoid(6),
    name: 'Radiohead — OK Computer (CD)',
    artist: 'Radiohead',
    category: 'cd',
    description: 'Классика альтернативного рока на компакт-диске.',
    price: 1190,
    stock: 18,
    year: 1997,
    rating: 4.9,
    image: 'https://upload.wikimedia.org/wikipedia/en/b/ba/Radioheadokcomputer.png'
  },
  {
    id: nanoid(6),
    name: 'The Smiths — The Queen Is Dead (кассета)',
    artist: 'The Smiths',
    category: 'cassette',
    description: 'Аудиокассета с альбомом 1986 года в стильной упаковке.',
    price: 990,
    stock: 14,
    year: 1986,
    rating: 4.6,
    image: 'https://upload.wikimedia.org/wikipedia/en/b/bf/The.smiths.the.queen.is.dead.albumart.jpg'
  },
  {
    id: nanoid(6),
    name: 'Joy Division — Unknown Pleasures (кассета)',
    artist: 'Joy Division',
    category: 'cassette',
    description: 'Лимитированный тираж аудиокассеты в чёрном корпусе.',
    price: 890,
    stock: 9,
    year: 1979,
    rating: 4.7,
    image: 'https://upload.wikimedia.org/wikipedia/en/0/0e/Unknown_Pleasures.jpg'
  },
  {
    id: nanoid(6),
    name: 'Аукцыон — Жилец вершин (кассета)',
    artist: 'Аукцыон',
    category: 'cassette',
    description: 'Аудиокассета с одним из самых необычных альбомов «Аукцыона».',
    price: 790,
    stock: 6,
    year: 1995,
    rating: 4.5,
    image: 'https://upload.wikimedia.org/wikipedia/ru/8/8c/Auktsyon_-_Zhilets_Vershin.jpg'
  },
  {
    id: nanoid(6),
    name: 'Книга: «Жизнь» Кита Ричардса',
    artist: 'Keith Richards',
    category: 'book',
    description: 'Автобиография гитариста The Rolling Stones, твёрдый переплёт.',
    price: 1590,
    stock: 11,
    year: 2010,
    rating: 4.8,
    image: 'https://upload.wikimedia.org/wikipedia/en/2/2d/Life_%28Keith_Richards_autobiography%29.jpg'
  },
  {
    id: nanoid(6),
    name: 'Книга: «Just Kids» Патти Смит',
    artist: 'Patti Smith',
    category: 'book',
    description: 'Мемуары Патти Смит о Нью-Йорке 1970-х и Роберте Мэпплторпе.',
    price: 1190,
    stock: 17,
    year: 2010,
    rating: 4.9,
    image: 'https://upload.wikimedia.org/wikipedia/en/2/2b/Just_Kids.jpg'
  },
  {
    id: nanoid(6),
    name: 'Книга: «Хроники» Боб Дилан',
    artist: 'Bob Dylan',
    category: 'book',
    description: 'Первый том автобиографии нобелевского лауреата Боба Дилана.',
    price: 1390,
    stock: 7,
    year: 2004,
    rating: 4.7,
    image: 'https://upload.wikimedia.org/wikipedia/en/0/09/Dylan_chronicles.jpg'
  }
];

module.exports = { initialProducts };
