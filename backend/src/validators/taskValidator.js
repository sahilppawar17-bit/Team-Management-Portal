const { body, validationResult } = require('express-validator');

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const createTaskValidator = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Task title is required')
    .isLength({ max: 150 })
    .withMessage('Title cannot exceed 150 characters'),
  body('project')
    .notEmpty()
    .withMessage('Project ID is required')
    .isMongoId()
    .withMessage('Invalid Project ID'),
  body('description')
    .optional()
    .trim(),
  body('assignedTo')
    .optional({ values: 'falsy' })
    .isMongoId()
    .withMessage('Invalid User ID for assignment'),
  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'completed', 'cancelled'])
    .withMessage('Invalid status values'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Invalid priority values'),
  body('dueDate')
    .optional({ values: 'falsy' })
    .isISO8601()
    .withMessage('Please provide a valid ISO8601 date'),
  validateResult,
];

const updateTaskValidator = [
  body('title')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Title cannot be empty')
    .isLength({ max: 150 })
    .withMessage('Title cannot exceed 150 characters'),
  body('description')
    .optional()
    .trim(),
  body('assignedTo')
    .optional({ values: 'falsy' })
    .isMongoId()
    .withMessage('Invalid User ID for assignment'),
  body('status')
    .optional()
    .isIn(['todo', 'in-progress', 'completed', 'cancelled'])
    .withMessage('Invalid status values'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Invalid priority values'),
  body('dueDate')
    .optional({ values: 'falsy' })
    .isISO8601()
    .withMessage('Please provide a valid ISO8601 date'),
  validateResult,
];

module.exports = {
  createTaskValidator,
  updateTaskValidator,
};
