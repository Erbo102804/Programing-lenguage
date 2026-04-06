const { Router } = require('express');
const { getAll, getById, create, update, remove } = require('../controllers/todoController');
const { authMiddleware } = require('../middlewares/auth');

const router = Router();

// Все маршруты требуют авторизации
router.use(authMiddleware);

router.get('/',     getAll);    // READ   — список
router.get('/:id',  getById);   // READ   — детальная карточка (GET by ID)
router.post('/',    create);    // CREATE
router.put('/:id',  update);    // UPDATE
router.delete('/:id', remove);  // DELETE

module.exports = router;
