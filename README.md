# Music Store — учебный проект по дисциплине «Фронтенд и бэкенд разработка»

Веб-приложение музыкального магазина: винил, CD, кассеты и книги музыкантов.
Состоит из двух частей:

- **backend/** — REST API на Node.js + Express с автоматической документацией Swagger.
- **frontend/** — SPA на React + SASS + axios.

Проект сделан как сводное практическое задание по практическим работам **№1–№5**
методички «Практические занятия. Фронтенд и бэкенд разработка (Часть 2 из 2)».

---

## Соответствие практическим работам и используемые технологии

В этом разделе показано, какие технологии и подходы из каждой практики
применены в проекте.

### Практическая работа №1 — CSS-препроцессоры (SASS/LESS)

Использован препроцессор **Sass (SCSS-синтаксис)**. В проекте применены все
ключевые возможности из методички:

- **Переменные** — палитра, отступы, шрифты:
  `frontend/src/styles/_variables.scss` (`$primary`, `$bg`, `$radius`, …).
- **Миксины** — переиспользуемые блоки стилей:
  `frontend/src/styles/_mixins.scss` (`@mixin card()`, `@mixin container()`,
  `@mixin flex()`, `@mixin grid()`, `@mixin clamp-lines()`, `@mixin badge()`).
- **Вложенность селекторов и `&`-модификаторы** в стиле БЭМ —
  `.header { &__inner { … } }`, `.btn { &--primary { … } &--danger { … } }`,
  `.card { &__cover { … } &__badge { &--vinyl { … } } }`.
- **Импорт модулей** через `@use` — `@use 'variables' as v; @use 'mixins' as m;`
  в `frontend/src/styles/index.scss`.
- **Цветовые функции** Sass — `lighten()`, `rgba()` (`@mixin badge($color)`).

> **Технологии:** Sass (SCSS), CSS, БЭМ-нотация.
> Компилируется автоматически react-scripts при импорте `.scss`, либо вручную
> командой `npm run sass` (как в методичке: `sass src/styles:src/styles`).

### Практическая работа №2 — Сервер на Node.js + Express

Серверная часть `backend/app.js` построена строго по схеме из практики №2:

- **Node.js + Express** — `const app = express()`, прослушка порта
  `app.listen(3000, …)`.
- **Маршруты** для всех HTTP-методов: `app.get`, `app.post`, `app.patch`,
  `app.delete` для CRUD-операций над товарами `/api/products`.
- **Middleware**:
  - `express.json()` — парсинг JSON-тела запросов;
  - `express.urlencoded({ extended: false })` — парсинг данных форм;
  - собственное middleware-логирование метода/URL/статуса;
  - обработчики 404 и глобальный обработчик ошибок.
- **URL- и query-параметры**: `req.params.id`, `req.query.category`,
  `req.query.q`.

> **Технологии:** Node.js, Express.js, npm.

### Практическая работа №3 — JSON и внешние API, тестирование в Postman

- Все ответы сервера сериализуются в **JSON** (`res.json(...)`,
  `res.status(...).json(...)`).
- В качестве «хранилища» используется массив объектов JSON
  (`backend/data.js`) с полями `id, name, artist, category, description,
  price, stock, year, rating, image`.
- Сервер пригоден для тестирования в **Postman**: достаточно поднять бэкенд и
  отправить запросы на `http://localhost:3000/api/products` — методы
  `GET / POST / PATCH / DELETE`, фильтрация через query-параметры
  `?category=vinyl&q=floyd`.
- Возвращаемые JSON-объекты имеют структуру, аналогичную примерам из методички
  (объект и массив объектов).

> **Технологии:** JSON, REST, Postman (для ручного тестирования).
> Примерные запросы для Postman приведены ниже в разделе «Запуск».

### Практическая работа №4 — API + React

Фронтенд `frontend/` повторяет архитектуру из практики №4 и расширяет её под
музыкальный магазин:

- **React** (`react`, `react-dom`, `react-scripts`) — SPA, хуки `useState`,
  `useEffect`, `useMemo`.
- **Структура из методички**: `src/api/index.js`, `src/components/`,
  `src/pages/<Page>/<Page>.jsx + .scss`.
- **axios** — клиент API (`src/api/index.js`), `axios.create({ baseURL: … })`,
  обёртка `api.getProducts/createProduct/updateProduct/deleteProduct`.
- **CORS** на бэкенде — разрешён origin `http://localhost:3001` для методов
  `GET, POST, PATCH, DELETE` (как в примере с `app.use(cors({...}))`).
- **CRUD-интерфейс** через модальное окно: создание, редактирование, удаление
  товаров с подтверждением.
- В каталоге **12 товаров** (по требованию: не менее 10). У каждой карточки
  есть название, категория, описание, цена, количество на складе, рейтинг и
  фото — все опциональные поля из методички тоже реализованы.

> **Технологии:** React, React Hooks, axios, CORS, Sass для оформления страницы.

### Практическая работа №5 — Расширенный REST API, Swagger

- Подключены **`swagger-jsdoc`** и **`swagger-ui-express`** (см.
  `backend/package.json`).
- В `backend/app.js` описана конфигурация **OpenAPI 3.0** (`openapi: '3.0.0'`,
  `info`, `servers`).
- Через **JSDoc-аннотации** (`/** @swagger … */`) описаны:
  - схема `Product` в `components/schemas`;
  - все CRUD-эндпоинты `/api/products` (`GET`, `POST`, `GET/:id`, `PATCH/:id`,
    `DELETE/:id`);
  - служебный эндпоинт `/api/categories`;
  - параметры пути и query, тела запросов, ответы 200/201/204/400/404.
- Документация автоматически доступна по адресу
  **`http://localhost:3000/api-docs`** и поддерживает интерактивный режим
  «Try it out».

> **Технологии:** Swagger / OpenAPI 3.0, swagger-jsdoc, swagger-ui-express.

---

## Стек проекта (сводно)

| Слой | Технологии |
|------|------------|
| Бэкенд | Node.js, Express, CORS, nanoid, swagger-jsdoc, swagger-ui-express |
| Фронтенд | React 18, react-scripts, axios, Sass (SCSS) |
| Документация API | Swagger UI на `/api-docs` |
| Тестирование API | Postman |

---

## Структура проекта

```
music-store/
├── README.md
├── backend/
│   ├── app.js              # Express + Swagger + CORS + CRUD товаров
│   ├── data.js             # Начальный каталог (12 товаров)
│   ├── package.json
│   └── .gitignore
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── App.js
        ├── index.js
        ├── api/
        │   └── index.js              # axios-клиент API
        ├── components/
        │   ├── CategoryFilter.jsx
        │   ├── Header.jsx
        │   ├── ProductCard.jsx
        │   ├── ProductModal.jsx
        │   └── ProductsList.jsx
        ├── pages/
        │   └── ProductsPage/
        │       └── ProductsPage.jsx
        └── styles/
            ├── _variables.scss       # Практика №1: переменные
            ├── _mixins.scss          # Практика №1: миксины
            └── index.scss            # Главный файл (вложенность, @use)
```

---

## Запуск

Требуется Node.js 18+ и npm.

### 1. Backend

```bash
cd backend
npm install
npm start
```

Сервер поднимется на `http://localhost:3000`.
Документация Swagger — `http://localhost:3000/api-docs`.

### 2. Frontend (в отдельном терминале)

```bash
cd frontend
npm install
npm start
```

Фронтенд запустится на `http://localhost:3001` (порт задан в скрипте `start`,
чтобы не конфликтовать с бэкендом).

> При запуске SCSS-файлы компилируются автоматически через `react-scripts`.
> Если хочется собрать CSS вручную (как в методичке), можно использовать
> `npm run sass` или `npm run sass:watch`.

### 3. Проверка в Postman (Практика №3)

Примеры запросов:

- `GET  http://localhost:3000/api/products` — список всех товаров.
- `GET  http://localhost:3000/api/products?category=vinyl` — фильтр.
- `GET  http://localhost:3000/api/products?q=floyd` — поиск.
- `POST http://localhost:3000/api/products`
  ```json
  {
    "name": "The Beatles — Abbey Road",
    "artist": "The Beatles",
    "category": "vinyl",
    "description": "Виниловое переиздание 2019",
    "price": 4290,
    "stock": 6,
    "year": 1969,
    "rating": 4.9
  }
  ```
- `PATCH http://localhost:3000/api/products/<id>` `{ "price": 3990 }`.
- `DELETE http://localhost:3000/api/products/<id>`.

---

## Возможности приложения

- Каталог музыкальных товаров четырёх категорий: винил, CD, кассеты, книги.
- Фильтр по категории и поиск по названию/исполнителю.
- Создание, редактирование, удаление товаров через модальное окно (CRUD).
- Валидация полей на бэкенде и фронтенде.
- Адаптивная вёрстка (медиа-запросы, grid с `auto-fill`).
- Тёмная тема с акцентами на цветах категорий.
