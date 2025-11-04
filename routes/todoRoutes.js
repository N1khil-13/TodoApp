const express = require('express');
const router = express.Router();
const {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
  getAllTodos
} = require('../controllers/todoController');
const { authMiddleware, isAdmin } = require('../middleware/auth');
const asyncHandler = require('../middleware/asyncHandler');

router.post('/', authMiddleware, asyncHandler(createTodo));
router.get('/', authMiddleware, asyncHandler(getTodos));
router.put('/:id', authMiddleware, asyncHandler(updateTodo));
router.delete('/:id', authMiddleware, asyncHandler(deleteTodo));
router.get('/all', authMiddleware, isAdmin, asyncHandler(getAllTodos));

module.exports = router;
