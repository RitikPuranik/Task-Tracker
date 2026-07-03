const Task = require('../models/Task');

const ALLOWED_SORT_FIELDS = ['createdAt', 'dueDate', 'priority', 'title', 'status'];
const PRIORITY_WEIGHT = { low: 1, medium: 2, high: 3 };

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// @desc    Get all tasks (supports status/priority filter, title search, sorting)
// @route   GET /api/tasks
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sortBy = 'createdAt', order = 'desc' } = req.query;

    const match = { user: req.user.id };
    if (status) match.status = status;
    if (priority) match.priority = priority;
    if (search) match.title = { $regex: escapeRegex(search), $options: 'i' };

    const sortField = ALLOWED_SORT_FIELDS.includes(sortBy) ? sortBy : 'createdAt';
    const sortDir = order === 'asc' ? 1 : -1;

    let tasks;
    if (sortField === 'priority') {
      // Sort by actual urgency (high > medium > low), not alphabetically
      tasks = await Task.aggregate([
        { $match: match },
        {
          $addFields: {
            priorityWeight: {
              $switch: {
                branches: Object.entries(PRIORITY_WEIGHT).map(([value, weight]) => ({
                  case: { $eq: ['$priority', value] },
                  then: weight,
                })),
                default: 0,
              },
            },
          },
        },
        { $sort: { priorityWeight: sortDir, createdAt: -1 } },
        { $project: { priorityWeight: 0 } },
      ]);
    } else {
      tasks = await Task.find(match).sort({ [sortField]: sortDir });
    }

    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single task
// @route   GET /api/tasks/:id
const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a task
// @route   POST /api/tasks
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const task = await Task.create({ title, description, status, priority, dueDate, user: req.user.id });
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
const updateTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { title, description, status, priority, dueDate },
      { new: true, runValidators: true, context: 'query' }
    );
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
