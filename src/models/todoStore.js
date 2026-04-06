/**
 * In-memory хранилище задач (todos).
 * В реальном проекте замените на БД.
 */
const todos = [];
let nextId = 1;

const todoStore = {
  /** Получить все задачи */
  getAll() {
    return [...todos];
  },

  /** Получить задачу по id */
  getById(id) {
    return todos.find(t => t.id === id) || null;
  },

  /** Создать задачу */
  create({ title, description = '' }) {
    const todo = {
      id: nextId++,
      title,
      description,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    todos.push(todo);
    return todo;
  },

  /** Обновить задачу */
  update(id, fields) {
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return null;
    todos[idx] = {
      ...todos[idx],
      ...fields,
      id: todos[idx].id,          // id менять нельзя
      updatedAt: new Date().toISOString(),
    };
    return todos[idx];
  },

  /** Удалить задачу */
  delete(id) {
    const idx = todos.findIndex(t => t.id === id);
    if (idx === -1) return false;
    todos.splice(idx, 1);
    return true;
  },
};

module.exports = todoStore;
