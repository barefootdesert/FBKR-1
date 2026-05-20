const express = require('express');
const cors = require('cors');
const { nanoid } = require('nanoid');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const { initialProducts } = require('./data');

const app = express();
const port = 3000;

// Список допустимых категорий товаров
const CATEGORIES = ['vinyl', 'cd', 'cassette', 'book'];

// "База данных" в памяти процесса
let products = [...initialProducts];

// ============================================================
// Middleware (Практическая работа №2)
// ============================================================
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Подключаем CORS, чтобы фронтенд на :3001 мог обращаться к API (Практика №4)
app.use(
  cors({
    origin: 'http://localhost:3001',
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Логирование запросов (Практика №4)
app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(
      `[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`
    );
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      console.log('Body:', req.body);
    }
  });
  next();
});

// ============================================================
// Swagger / OpenAPI (Практическая работа №5)
// ============================================================
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Music Store API',
      version: '1.0.0',
      description:
        'REST API музыкального магазина. CRUD-операции над товарами: винил, CD, кассеты, книги музыкантов.'
    },
    servers: [
      {
        url: `http://localhost:${port}`,
        description: 'Локальный сервер'
      }
    ]
  },
  apis: ['./app.js']
};
const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       required:
 *         - name
 *         - category
 *         - price
 *         - stock
 *       properties:
 *         id:
 *           type: string
 *           description: Автоматически сгенерированный уникальный ID товара
 *         name:
 *           type: string
 *           description: Название товара (например, название альбома или книги)
 *         artist:
 *           type: string
 *           description: Исполнитель / автор
 *         category:
 *           type: string
 *           enum: [vinyl, cd, cassette, book]
 *           description: Категория товара
 *         description:
 *           type: string
 *           description: Краткое описание товара
 *         price:
 *           type: number
 *           description: Цена в рублях
 *         stock:
 *           type: integer
 *           description: Количество на складе
 *         year:
 *           type: integer
 *           description: Год выпуска
 *         rating:
 *           type: number
 *           description: Рейтинг товара (0..5)
 *         image:
 *           type: string
 *           description: URL обложки/изображения
 *       example:
 *         id: "abc123"
 *         name: "Pink Floyd — The Dark Side of the Moon"
 *         artist: "Pink Floyd"
 *         category: "vinyl"
 *         description: "Виниловая пластинка 180 г"
 *         price: 4990
 *         stock: 12
 *         year: 1973
 *         rating: 4.9
 *         image: "https://example.com/cover.jpg"
 */

// ============================================================
// Утилиты (Практика №4)
// ============================================================
function findProductOr404(id, res) {
  const product = products.find((p) => p.id === id);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return null;
  }
  return product;
}

function validateProductPayload(body, { partial = false } = {}) {
  const errors = [];
  const { name, category, price, stock } = body;

  if (!partial || name !== undefined) {
    if (typeof name !== 'string' || !name.trim()) {
      errors.push('Поле name обязательно и должно быть непустой строкой');
    }
  }
  if (!partial || category !== undefined) {
    if (!CATEGORIES.includes(category)) {
      errors.push(`Поле category должно быть одним из: ${CATEGORIES.join(', ')}`);
    }
  }
  if (!partial || price !== undefined) {
    const num = Number(price);
    if (!Number.isFinite(num) || num < 0) {
      errors.push('Поле price должно быть неотрицательным числом');
    }
  }
  if (!partial || stock !== undefined) {
    const num = Number(stock);
    if (!Number.isInteger(num) || num < 0) {
      errors.push('Поле stock должно быть неотрицательным целым числом');
    }
  }
  return errors;
}

// ============================================================
// Маршруты CRUD (Практики №2, №3, №4)
// ============================================================

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Возвращает список всех товаров с возможной фильтрацией
 *     tags: [Products]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [vinyl, cd, cassette, book]
 *         required: false
 *         description: Фильтр по категории
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         required: false
 *         description: Поиск по названию / исполнителю
 *     responses:
 *       200:
 *         description: Список товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
app.get('/api/products', (req, res) => {
  const { category, q } = req.query;
  let result = products;

  if (category) {
    result = result.filter((p) => p.category === category);
  }
  if (q) {
    const needle = String(q).toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(needle) ||
        (p.artist && p.artist.toLowerCase().includes(needle))
    );
  }
  res.json(result);
});

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Получает товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       200:
 *         description: Данные товара
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 */
app.get('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  res.json(product);
});

/**
 * @swagger
 * /api/products:
 *   post:
 *     summary: Создаёт новый товар
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       201:
 *         description: Товар успешно создан
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Ошибка в теле запроса
 */
app.post('/api/products', (req, res) => {
  const errors = validateProductPayload(req.body);
  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });

  const {
    name,
    artist = '',
    category,
    description = '',
    price,
    stock,
    year = null,
    rating = 0,
    image = ''
  } = req.body;

  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    artist: String(artist).trim(),
    category,
    description: String(description).trim(),
    price: Number(price),
    stock: Number(stock),
    year: year !== null && year !== '' ? Number(year) : null,
    rating: Number(rating) || 0,
    image: String(image).trim()
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

/**
 * @swagger
 * /api/products/{id}:
 *   patch:
 *     summary: Частично обновляет товар
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Product'
 *     responses:
 *       200:
 *         description: Обновлённый товар
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Ошибка валидации
 *       404:
 *         description: Товар не найден
 */
app.patch('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;

  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({ error: 'Nothing to update' });
  }
  const errors = validateProductPayload(req.body, { partial: true });
  if (errors.length) return res.status(400).json({ error: 'Validation failed', details: errors });

  const fields = ['name', 'artist', 'category', 'description', 'price', 'stock', 'year', 'rating', 'image'];
  for (const field of fields) {
    if (req.body[field] === undefined) continue;
    if (['price', 'stock', 'year', 'rating'].includes(field)) {
      product[field] = req.body[field] === '' || req.body[field] === null ? null : Number(req.body[field]);
    } else {
      product[field] = String(req.body[field]).trim();
    }
  }
  res.json(product);
});

/**
 * @swagger
 * /api/products/{id}:
 *   delete:
 *     summary: Удаляет товар по ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID товара
 *     responses:
 *       204:
 *         description: Товар успешно удалён
 *       404:
 *         description: Товар не найден
 */
app.delete('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const exists = products.some((p) => p.id === id);
  if (!exists) return res.status(404).json({ error: 'Product not found' });
  products = products.filter((p) => p.id !== id);
  res.status(204).send();
});

/**
 * @swagger
 * /api/categories:
 *   get:
 *     summary: Возвращает список доступных категорий
 *     tags: [Meta]
 *     responses:
 *       200:
 *         description: Массив категорий
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 */
app.get('/api/categories', (_req, res) => {
  res.json(CATEGORIES);
});

// Корневая страница
app.get('/', (_req, res) => {
  res.send(
    'Music Store API запущен. Документация Swagger доступна по адресу /api-docs'
  );
});

// 404 для всех остальных маршрутов
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Глобальный обработчик ошибок
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
  console.log(`Swagger UI доступен по адресу http://localhost:${port}/api-docs`);
});
