const express = require('express');
const router = express.Router();
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { taskValidationRules, idValidationRule } = require('../middleware/validateTask');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getTasks).post(protect, taskValidationRules, createTask);

router
  .route('/:id')
  .get(protect, idValidationRule, getTask)
  .put(protect, idValidationRule, taskValidationRules, updateTask)
  .delete(protect, idValidationRule, deleteTask);

module.exports = router;
