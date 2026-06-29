const User = require('../models/User');
const Project = require('../models/Project');
const Task = require('../models/Task');
const { generateToken } = require('../utils/jwt');

const registerUser = async ({ name, email, password }) => {
  const userExists = await User.findOne({ email });
  if (userExists) {
    throw new Error('User already exists');
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    token: generateToken(user._id),
  };
};

const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    throw new Error('Invalid email or password');
  }

  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    token: generateToken(user._id),
  };
};

const getUserProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};

const updateUserProfile = async (userId, updateFields) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new Error('User not found');
  }

  if (updateFields.name) user.name = updateFields.name;
  if (updateFields.email) {
    const emailExists = await User.findOne({ email: updateFields.email, _id: { $ne: userId } });
    if (emailExists) {
      throw new Error('Email is already in use by another account');
    }
    user.email = updateFields.email;
  }
  if (updateFields.avatar !== undefined) user.avatar = updateFields.avatar;

  const updatedUser = await user.save();
  return updatedUser;
};

const changeUserPassword = async (userId, { oldPassword, newPassword }) => {
  const user = await User.findById(userId).select('+password');
  if (!user || !(await user.matchPassword(oldPassword))) {
    throw new Error('Incorrect current password');
  }

  user.password = newPassword;
  await user.save();
  return { message: 'Password changed successfully' };
};

const getUserStatistics = async (userId) => {
  // Projects count (owned or as a member)
  const projectsCount = await Project.countDocuments({
    $or: [{ owner: userId }, { members: userId }],
  });

  // Tasks assigned to user
  const totalTasks = await Task.countDocuments({ assignedTo: userId });
  const completedTasks = await Task.countDocuments({ assignedTo: userId, status: 'completed' });
  const pendingTasks = await Task.countDocuments({ assignedTo: userId, status: { $in: ['todo', 'in-progress'] } });
  const overdueTasks = await Task.countDocuments({
    assignedTo: userId,
    status: { $in: ['todo', 'in-progress'] },
    dueDate: { $lt: new Date() },
  });

  return {
    projectsCount,
    totalTasks,
    completedTasks,
    pendingTasks,
    overdueTasks,
  };
};

const getAllUsers = async () => {
  return await User.find({}).select('name email role avatar');
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  changeUserPassword,
  getUserStatistics,
  getAllUsers,
};
