const Project = require('../models/Project');
const Task = require('../models/Task');
const Notification = require('../models/Notification');

const createProject = async (projectData, ownerId) => {
  const project = await Project.create({
    ...projectData,
    owner: ownerId,
  });

  // Create notifications for members
  if (project.members && project.members.length > 0) {
    const notifications = project.members.map((memberId) => ({
      recipient: memberId,
      sender: ownerId,
      project: project._id,
      type: 'project_added',
      message: `You have been added to the project "${project.name}"`,
    }));
    await Notification.insertMany(notifications);
  }

  return project;
};

const updateProject = async (projectId, projectData, userId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new Error('Project not found');
  }

  // Only owner can update project settings/members
  if (project.owner.toString() !== userId.toString()) {
    throw new Error('Not authorized to update this project');
  }

  // Collect new members for notifications
  const existingMembers = project.members.map(m => m.toString());
  const updatedMembers = projectData.members || [];
  const newMembers = updatedMembers.filter(m => !existingMembers.includes(m.toString()));

  // Update fields
  Object.assign(project, projectData);
  const updatedProject = await project.save();

  // Create notification for new members
  if (newMembers.length > 0) {
    const notifications = newMembers.map((memberId) => ({
      recipient: memberId,
      sender: userId,
      project: project._id,
      type: 'project_added',
      message: `You have been added to the project "${project.name}"`,
    }));
    await Notification.insertMany(notifications);
  }

  return updatedProject;
};

const deleteProject = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new Error('Project not found');
  }

  if (project.owner.toString() !== userId.toString()) {
    throw new Error('Not authorized to delete this project');
  }

  // Delete all tasks in the project
  await Task.deleteMany({ project: projectId });

  // Delete project
  await Project.findByIdAndDelete(projectId);
  return { message: 'Project and associated tasks deleted successfully' };
};

const archiveProject = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new Error('Project not found');
  }

  if (project.owner.toString() !== userId.toString()) {
    throw new Error('Not authorized to archive this project');
  }

  project.status = 'archived';
  return await project.save();
};

const restoreProject = async (projectId, userId) => {
  const project = await Project.findById(projectId);
  if (!project) {
    throw new Error('Project not found');
  }

  if (project.owner.toString() !== userId.toString()) {
    throw new Error('Not authorized to restore this project');
  }

  project.status = 'active';
  return await project.save();
};

const getProjectDetails = async (projectId) => {
  const project = await Project.findById(projectId)
    .populate('owner', 'name email avatar')
    .populate('members', 'name email avatar');

  if (!project) {
    throw new Error('Project not found');
  }

  // Fetch project stats
  const totalTasks = await Task.countDocuments({ project: projectId });
  const completedTasks = await Task.countDocuments({ project: projectId, status: 'completed' });
  const todoTasks = await Task.countDocuments({ project: projectId, status: 'todo' });
  const inProgressTasks = await Task.countDocuments({ project: projectId, status: 'in-progress' });
  const cancelledTasks = await Task.countDocuments({ project: projectId, status: 'cancelled' });

  const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    project,
    stats: {
      totalTasks,
      completedTasks,
      todoTasks,
      inProgressTasks,
      cancelledTasks,
      progress,
    },
  };
};

const queryProjects = async (userId, queryOptions) => {
  const { search, status, sort, page = 1, limit = 10 } = queryOptions;

  // Build filter query: User must be owner OR member
  const filter = {
    $or: [{ owner: userId }, { members: userId }],
  };

  if (status) {
    filter.status = status;
  }

  if (search) {
    filter.$and = [
      {
        $or: [{ owner: userId }, { members: userId }],
      },
      {
        $or: [
          { name: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } },
        ],
      },
    ];
    delete filter.$or; // Merge into $and logic
  }

  // Build Sort query
  let sortQuery = { createdAt: -1 }; // default newest
  if (sort === 'oldest') {
    sortQuery = { createdAt: 1 };
  } else if (sort === 'alphabetical') {
    sortQuery = { name: 1 };
  }

  // Pagination
  const skip = (parseInt(page) - 1) * parseInt(limit);

  const total = await Project.countDocuments(filter);
  const projects = await Project.find(filter)
    .sort(sortQuery)
    .skip(skip)
    .limit(parseInt(limit))
    .populate('owner', 'name email avatar')
    .populate('members', 'name email avatar');

  // Compute progress statistics for each project
  const projectsWithStats = await Promise.all(
    projects.map(async (project) => {
      const totalTasks = await Task.countDocuments({ project: project._id });
      const completedTasks = await Task.countDocuments({ project: project._id, status: 'completed' });
      const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

      return {
        ...project.toObject(),
        progress,
        taskCount: totalTasks,
        membersCount: project.members.length,
      };
    })
  );

  return {
    projects: projectsWithStats,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / limit),
  };
};

module.exports = {
  createProject,
  updateProject,
  deleteProject,
  archiveProject,
  restoreProject,
  getProjectDetails,
  queryProjects,
};
