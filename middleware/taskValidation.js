const { body, param, query, validationResult } = require('express-validator');
const validateTask = [
    body('title')
        .trim()
        .notEmpty()
        .withMessage('Title is required')
        .isLength({ min: 3, max: 100 })
        .withMessage('Title must be between 3 and 100 characters'),

    body('description')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters'),

    body('status')
        .optional()
        .isIn(['Pending', 'In Progress', 'Completed'])
        .withMessage('Invalid task status'),

    body('priority')
        .optional()
        .isIn(['Low', 'Medium', 'High'])
        .withMessage('Invalid task priority'),

        body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
];

const validateTaskId = [
    param('id')
        .isMongoId()
        .withMessage('Invalid task ID')
];
const checkValidation = (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    next();
};
const validateTaskUpdate = [
    body('title')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Title cannot be empty')
        .isLength({ min: 3, max: 100 })
        .withMessage('Title must be between 3 and 100 characters'),

    body('description')
        .optional()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Description cannot exceed 500 characters'),

        body('status')
    .optional()
    .isIn(['Pending', 'In Progress', 'Completed'])
    .withMessage('Invalid task status'),

    body('priority')
    .optional()
    .isIn(['Low', 'Medium', 'High'])
    .withMessage('Invalid task priority'),
    body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Due date must be a valid date')
];

const validateTaskQuery = [
    query('status')
        .optional()
        .isIn(['Pending', 'In Progress', 'Completed'])
        .withMessage('Invalid task status'),

    query('priority')
        .optional()
        .isIn(['Low', 'Medium', 'High'])
        .withMessage('Invalid task priority')
];

module.exports = {
    validateTask,
    validateTaskUpdate,
    validateTaskId,
        validateTaskQuery,
    checkValidation
}; 
