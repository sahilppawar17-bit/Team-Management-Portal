const Task = require('../models/Task');
const Comment = require('../models/Comment');
const Notification = require('../models/Notification');
const Project = require('../models/Project');

const createTask = async (taskData, userId) => {
  const project = await Project.findById(taskData.project);
  if (!project) {
    throw new Error('Project not found');
  }

  // Ensure user is owner or member of project
  const isMember = project.members.some((id) => id.toString() === userId.toString());
  const isOwner = project.owner.toString() === userId.toString();
  if (!isMember && !isOwner) {
    throw new Error('Not authorized to add tasks to this project');
  }

  const task = await Task.create({
    ...taskData,
    createdBy: userId,
  });

  // Notify assignee
  if (task.assignedTo) {
    await Notification.create({
      recipient: task.assignedTo,
      sender: userId,
      project: task.project,
      task: task._id,
      type: 'task_assigned',
      message: `You have been assigned the task "${task.title}"`,
    });
  }

  return await Task.findById(task._id)
    .populate('assignedTo', 'name email avatar')
    .populate('createdBy', 'name email avatar')
    .populate('project', 'name');
};

const updateTask = async (taskId, updateData, userId) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new Error('Task not found');
  }

  const previousAssignee = task.assignedTo ? task.assignedTo.toString() : null;
  const previousStatus = task.status;

  // Update fields
  Object.assign(task, updateData);
  const updatedTask = await task.save();

  // Handle assignment notification
  if (updatedTask.assignedTo && updatedTask.assignedTo.toString() !== previousAssignee) {
    await Notification.create({
      recipient: updatedTask.assignedTo,
      sender: userId,
      project: updatedTask.project,
      task: updatedTask._id,
      type: 'task_assigned',
      message: `You have been assigned the task "${updatedTask.title}"`,
    });
  }

  // Handle task completion notification
  if (updatedTask.status === 'completed' && previousStatus !== 'completed') {
    // Notify project owner if someone else completed it
    const project = await Project.findById(updatedTask.project);
    if (project && project.owner.toString() !== userId.toString()) {
      await Notification.create({
        recipient: project.owner,
        sender: userId,
        project: updatedTask.project,
        task: updatedTask._id,
        type: 'task_completed',
        message: `Task "${updatedTask.title}" has been completed by ${updatedTask.assignedTo ? 'the assignee' : 'a team member'}`,
      });
    }
  }

  return await Task.findById(taskId)
    .populate('assignedTo', 'name email avatar')
    .populate('createdBy', 'name email avatar')
    .populate('project', 'name');
};

const deleteTask = async (taskId, userId) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new Error('Task not found');
  }

  // Delete comments
  await Comment.deleteMany({ task: taskId });

  // Delete Task
  await Task.findByIdAndDelete(taskId);
  return { message: 'Task and comments deleted successfully' };
};

const getTaskDetails = async (taskId) => {
  const task = await Task.findById(taskId)
    .populate('assignedTo', 'name email avatar')
    .populate('createdBy', 'name email avatar')
    .populate('project', 'name status owner members');

  if (!task) {
    throw new Error('Task not found');
  }
  return task;
};

const queryTasks = async (userId, queryOptions) => {
  const { project, status, priority, search, sort, page = 1, limit = 20, assignedTo } = queryOptions;

  // Build query filter
  const filter = {};

  if (project) {
    filter.project = project;
  } else {
    // Global query: Fetch all tasks from projects the user is involved in
    const userProjects = await Project.find({
      $or: [{ owner: userId }, { members: userId }],
    }).select('_id');
    const projectIds = userProjects.map((p) => p._id);
    filter.project = { $in: projectIds };
  }

  if (status) {
    filter.status = status;
  }

  if (priority) {
    filter.priority = priority;
  }

  if (assignedTo) {
    filter.assignedTo = assignedTo;
  }

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  // Build sort logic
  let sortQuery = { createdAt: -1 }; // newest
  if (sort === 'oldest') {
    sortQuery = { createdAt: 1 };
  } else if (sort === 'dueDate') {
    sortQuery = { dueDate: 1 };
  } else if (sort === 'priority') {
    // Custom logic on code layer, or sorting by key
    sortQuery = { priority: 1 };
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const total = await Task.countDocuments(filter);
  const tasks = await Task.find(filter)
    .sort(sortQuery)
    .skip(skip)
    .limit(parseInt(limit))
    .populate('assignedTo', 'name email avatar')
    .populate('createdBy', 'name email avatar')
    .populate('project', 'name status');

  return {
    tasks,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
  };
};

// Comments Management
const addTaskComment = async (taskId, userId, content) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new Error('Task not found');
  }

  const comment = await Comment.create({
    task: taskId,
    user: userId,
    content,
  });

  // Notify assignee or creator if someone else commented
  const taskAssignee = task.assignedTo ? task.assignedTo.toString() : null;
  const taskCreator = task.createdBy.toString();

  if (taskAssignee && taskAssignee !== userId.toString()) {
    await Notification.create({
      recipient: task.assignedTo,
      sender: userId,
      project: task.project,
      task: task._id,
      type: 'comment_added',
      message: `A new comment was added to your assigned task: "${task.title}"`,
    });
  }

  if (taskCreator !== userId.toString() && taskCreator !== taskAssignee) {
    await Notification.create({
      recipient: task.createdBy,
      sender: userId,
      project: task.project,
      task: task._id,
      type: 'comment_added',
      message: `A new comment was added to the task you created: "${task.title}"`,
    });
  }

  return await Comment.findById(comment._id).populate('user', 'name email avatar');
};

const getTaskComments = async (taskId) => {
  return await Comment.find({ task: taskId })
    .sort({ createdAt: 1 })
    .populate('user', 'name email avatar');
};

const deleteTaskComment = async (commentId, userId) => {
  const comment = await Comment.findById(commentId);
  if (!comment) {
    throw new Error('Comment not found');
  }

  if (comment.user.toString() !== userId.toString()) {
    throw new Error('Not authorized to delete this comment');
  }

  await Comment.findByIdAndDelete(commentId);
  return { message: 'Comment deleted successfully' };
};

// File Attachments Management
const addTaskAttachment = async (taskId, file, userId) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new Error('Task not found');
  }

  const relativeUrl = `/uploads/${file.filename}`;
  const attachment = {
    fileName: file.originalname,
    fileUrl: relativeUrl,
  };

  task.attachments.push(attachment);
  await task.save();

  return task.attachments[task.attachments.length - 1];
};

const removeTaskAttachment = async (taskId, attachmentId, userId) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new Error('Task not found');
  }

  task.attachments = task.attachments.filter((att) => att._id.toString() !== attachmentId.toString());
  await task.save();

  return { message: 'Attachment removed successfully' };
};

module.exports = {
  createTask,
  updateTask,
  deleteTask,
  getTaskDetails,
  queryTasks,
  addTaskComment,
  getTaskComments,
  deleteTaskComment,
  addTaskAttachment,
  removeTaskAttachment,
};
