const express = require('express');
const authRouter = require('./routes/auth');
const todosRouter = require('./routes/todos');
const { authMiddleware } = require('./middlewares/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Парсинг JSON тела запросов
app.use(express.json());

// Маршруты аутентификации (регистрация, вход, профиль)
app.use('/auth', authRouter);

// CORS для клиента на порту 5173 (Vite dev server)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// Маршруты задач (требуют JWT)
app.use('/todos', todosRouter);

// Пример защищённого маршрута — доступен только авторизованным пользователям
app.get('/protected', authMiddleware, (req, res) => {
  res.json({
    message: `Привет, ${req.user.username}! Это защищённый маршрут.`,
    user: req.user,
  });
});

// 404 для неизвестных маршрутов
app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден.' });
});

// Глобальный обработчик ошибок
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Внутренняя ошибка сервера.' });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log('Доступные маршруты:');
  console.log('  POST /auth/register  — регистрация');
  console.log('  POST /auth/login     — вход');
  console.log('  GET  /auth/me        — профиль (требует JWT)');
  console.log('  GET  /protected      — защищённый маршрут (требует JWT)');
  console.log('  GET  /todos          — список задач (требует JWT)');
  console.log('  GET  /todos/:id      — детальная карточка задачи (требует JWT)');
  console.log('  POST /todos          — создать задачу (требует JWT)');
  console.log('  PUT  /todos/:id      — обновить задачу (требует JWT)');
  console.log('  DELETE /todos/:id    — удалить задачу (требует JWT)');
});

module.exports = app;
