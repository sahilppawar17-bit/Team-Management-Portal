const projectService = require('../services/projectService');

const getProjects = async (req, res, next) => {
  try {
    const result = await projectService.queryProjects(req.user._id, req.query);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createProject = async (req, res, next) => {
  try {
    const project = await projectService.createProject(req.body, req.user._id);
    res.status(201).json(project);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const getProject = async (req, res, next) => {
  try {
    const projectData = await projectService.getProjectDetails(req.params.id);
    res.status(200).json(projectData);
  } catch (error) {
    res.status(404);
    next(error);
  }
};

const updateProject = async (req, res, next) => {
  try {
    const updated = await projectService.updateProject(req.params.id, req.body, req.user._id);
    res.status(200).json(updated);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const deleteProject = async (req, res, next) => {
  try {
    const result = await projectService.deleteProject(req.params.id, req.user._id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const archiveProject = async (req, res, next) => {
  try {
    const project = await projectService.archiveProject(req.params.id, req.user._id);
    res.status(200).json(project);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const restoreProject = async (req, res, next) => {
  try {
    const project = await projectService.restoreProject(req.params.id, req.user._id);
    res.status(200).json(project);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

module.exports = {
  getProjects,
  createProject,
  getProject,
  updateProject,
  deleteProject,
  archiveProject,
  restoreProject,
};
