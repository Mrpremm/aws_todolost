// src/routes/todoRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} = require('../controllers/todoController');

// Route for getting all todos and creating a new one
router.route('/')
  .get(getAllTodos)
  .post(createTodo);

// Route for updating and deleting a specific todo by ID
router.route('/:id')
  .put(updateTodo)
  .delete(deleteTodo);

module.exports = router;