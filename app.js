// app.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const todoRoutes = require('./src/routes/todoRoutes');

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To parse JSON bodies from requests

// API Routes
app.use('/api/todos', todoRoutes);

// Simple root route for health check
app.get('/', (req, res) => {
    res.send('<h2>To-Do List API is running...</h2>');
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});