const express = require('express');
const router = express.Router();
const { 
  getTasks, 
  createTask, 
  updateTask, 
  deleteTask 
} = require('../controllers/taskController');

// Import the security middleware
const { protect } = require('../middleware/authMiddleware');

// Route configurations
// Passing 'protect' as the second argument locks down the route
router.get('/', protect, getTasks);       // GET /api/tasks
router.post('/', protect, createTask);     // POST /api/tasks
router.put('/:id', protect, updateTask);   // PUT /api/tasks/:id
router.delete('/:id', protect, deleteTask); // DELETE /api/tasks/:id

module.exports = router;