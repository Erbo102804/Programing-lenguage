const todoStore = require('../models/todoStore');

/** GET /todos — список всех задач */
function getAll(req, res) {
  const todos = todoStore.getAll();
  res.json({ todos });
}

/** GET /todos/:id — детальная карточка задачи */
function getById(req, res) {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'id должен быть числом.' });
  }
  const todo = todoStore.getById(id);
  if (!todo) {
    return res.status(404).json({ error: `Задача с id=${id} не найдена.` });
  }
  res.json({ todo });
}

/** POST /todos — создать задачу */
function create(req, res) {
  const { title, description } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Поле title обязательно.' });
  }
  const todo = todoStore.create({ title: title.trim(), description });
  res.status(201).json({ message: 'Задача создана.', todo });
}

/** PUT /todos/:id — обновить задачу */
function update(req, res) {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'id должен быть числом.' });
  }

  const { title, description, completed } = req.body;
  const fields = {};
  if (title !== undefined) {
    if (!title.trim()) return res.status(400).json({ error: 'title не может быть пустым.' });
    fields.title = title.trim();
  }
  if (description !== undefined) fields.description = description;
  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: 'completed должен быть boolean.' });
    }
    fields.completed = completed;
  }

  const todo = todoStore.update(id, fields);
  if (!todo) {
    return res.status(404).json({ error: `Задача с id=${id} не найдена.` });
  }
  res.json({ message: 'Задача обновлена.', todo });
}

/** DELETE /todos/:id — удалить задачу */
function remove(req, res) {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'id должен быть числом.' });
  }
  const deleted = todoStore.delete(id);
  if (!deleted) {
    return res.status(404).json({ error: `Задача с id=${id} не найдена.` });
  }
  res.json({ message: `Задача с id=${id} удалена.` });
}

module.exports = { getAll, getById, create, update, remove };
