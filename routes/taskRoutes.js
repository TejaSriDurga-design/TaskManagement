
const express = require('express');
const router = express.Router();

const {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    deleteAllTasks
} = require('../controllers/taskController');

const { protect } = require('../middleware/authMiddleware');
const {
    validateTask,
    validateTaskUpdate,
    validateTaskId,
    validateTaskQuery,
    checkValidation
} = require('../middleware/taskValidation');

// Protect all task routes
router.use(protect);


// GET all tasks
router.get('/', validateTaskQuery, checkValidation, getTasks);

// GET one task

router.get('/:id', validateTaskId, checkValidation, getTaskById);
// CREATE task
router.post('/', validateTask, checkValidation, createTask);

// UPDATE task
router.put('/:id', validateTaskId, validateTaskUpdate, checkValidation, updateTask);

// DELETE all tasks
router.delete('/delete-all', deleteAllTasks);

// DELETE one task
router.delete('/:id', validateTaskId, checkValidation, deleteTask);

module.exports = router;
