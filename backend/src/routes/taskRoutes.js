const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');
const { createTaskValidator, updateTaskValidator } = require('../validators/taskValidator');

router.use(protect); // All task routes require authentication

router.route('/')
  .get(taskController.getTasks)
  .post(createTaskValidator, taskController.createTask);

router.route('/:id')
  .get(taskController.getTask)
  .put(updateTaskValidator, taskController.updateTask)
  .delete(taskController.deleteTask);

// Task comments endpoints
router.route('/:id/comments')
  .get(taskController.getComments)
  .post(taskController.addComment);

router.delete('/:id/comments/:commentId', taskController.deleteComment);

// Task attachments endpoints
router.post('/:id/attachments', upload.single('file'), taskController.addAttachment);
router.delete('/:id/attachments/:attachmentId', taskController.removeAttachment);

module.exports = router;
