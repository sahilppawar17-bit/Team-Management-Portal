const taskService = require('../services/taskService');

const getTasks = async (req, res, next) => {
  try {
    const result = await taskService.queryTasks(req.user._id, req.query);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask(req.body, req.user._id);
    res.status(201).json(task);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {
    const task = await taskService.getTaskDetails(req.params.id);
    res.status(200).json(task);
  } catch (error) {
    res.status(404);
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(req.params.id, req.body, req.user._id);
    res.status(200).json(task);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const result = await taskService.deleteTask(req.params.id, req.user._id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

// Comments Controllers
const addComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ message: 'Comment content is required' });
    }
    const comment = await taskService.addTaskComment(req.params.id, req.user._id, content);
    res.status(201).json(comment);
  } catch (error) {
    next(error);
  }
};

const getComments = async (req, res, next) => {
  try {
    const comments = await taskService.getTaskComments(req.params.id);
    res.status(200).json(comments);
  } catch (error) {
    next(error);
  }
};

const deleteComment = async (req, res, next) => {
  try {
    const result = await taskService.deleteTaskComment(req.params.commentId, req.user._id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

// Attachments Controllers
const addAttachment = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please provide a file to attach' });
    }
    const attachment = await taskService.addTaskAttachment(req.params.id, req.file, req.user._id);
    res.status(201).json(attachment);
  } catch (error) {
    next(error);
  }
};

const removeAttachment = async (req, res, next) => {
  try {
    const result = await taskService.removeTaskAttachment(req.params.id, req.params.attachmentId, req.user._id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
  getTask,
  updateTask,
  deleteTask,
  addComment,
  getComments,
  deleteComment,
  addAttachment,
  removeAttachment,
};
