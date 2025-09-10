// src/controllers/todoController.js
const db = require('../config/db');

// @desc    Get all todos
// @route   GET /api/todos
exports.getAllTodos = async (req, res) => {
  try {
    const query = 'SELECT * FROM todos ORDER BY created_at DESC';
    const [todos] = await db.query(query);
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Create a new todo
// @route   POST /api/todos
exports.createTodo = async (req, res) => {
  try {
    const { task } = req.body;
    if (!task) {
      return res.status(400).json({ message: 'Task cannot be empty' });
    }

    const query = 'INSERT INTO todos (task) VALUES (?)';
    const [result] = await db.query(query, [task]);
    
    res.status(201).json({ 
        message: 'Todo created successfully', 
        todoId: result.insertId 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Update a todo
// @route   PUT /api/todos/:id
exports.updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { task, is_completed } = req.body;

        if (task === undefined || is_completed === undefined) {
            return res.status(400).json({ message: 'Both task and is_completed status are required' });
        }

        const query = 'UPDATE todos SET task = ?, is_completed = ? WHERE id = ?';
        const [result] = await db.query(query, [task, is_completed, id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `Todo with ID ${id} not found` });
        }
        
        res.status(200).json({ message: `Todo ${id} updated successfully` });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};

// @desc    Delete a todo
// @route   DELETE /api/todos/:id
exports.deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const query = 'DELETE FROM todos WHERE id = ?';
        const [result] = await db.query(query, [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `Todo with ID ${id} not found` });
        }

        res.status(200).json({ message: `Todo ${id} deleted successfully` });
    } catch (error) {
        res.status(500).json({ message: 'Server Error', error: error.message });
    }
};