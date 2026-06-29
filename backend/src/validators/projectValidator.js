const { body, validationResult } = require('express-validator');

const validateResult = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

const createProjectValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Project name is required')
    .isLength({ max: 100 })
    .withMessage('Project name cannot exceed 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  body('members')
    .optional()
    .isArray()
    .withMessage('Members must be an array of IDs'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid ISO8601 date format'),
  validateResult,
];

const updateProjectValidator = [
  body('name')
    .optional()
    .trim()
    .notEmpty()
    .withMessage('Project name cannot be empty')
    .isLength({ max: 100 })
    .withMessage('Project name cannot exceed 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  body('members')
    .optional()
    .isArray()
    .withMessage('Members must be an array of IDs'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid ISO8601 date format'),
  body('status')
    .optional()
    .isIn(['active', 'archived'])
    .withMessage('Status must be either active or archived'),
  validateResult,
];

module.exports = {
  createProjectValidator,
  updateProjectValidator,
};
