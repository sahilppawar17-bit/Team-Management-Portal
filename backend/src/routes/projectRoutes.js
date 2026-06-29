const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { protect } = require('../middlewares/authMiddleware');
const { createProjectValidator, updateProjectValidator } = require('../validators/projectValidator');

router.use(protect); // All project routes require authentication

router.route('/')
  .get(projectController.getProjects)
  .post(createProjectValidator, projectController.createProject);

router.route('/:id')
  .get(projectController.getProject)
  .put(updateProjectValidator, projectController.updateProject)
  .delete(projectController.deleteProject);

router.put('/:id/archive', projectController.archiveProject);
router.put('/:id/restore', projectController.restoreProject);

module.exports = router;
