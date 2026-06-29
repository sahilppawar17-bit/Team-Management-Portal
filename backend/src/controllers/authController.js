const authService = require('../services/authService');
const Notification = require('../models/Notification');

const register = async (req, res, next) => {
  try {
    const result = await authService.registerUser(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    // Clear session cookies if any, or just send a success message (client discards local token)
    res.status(200).json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

const getProfile = async (req, res, next) => {
  try {
    const profile = await authService.getUserProfile(req.user._id);
    res.status(200).json(profile);
  } catch (error) {
    res.status(404);
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const updateData = { ...req.body };
    
    // Check if avatar file was uploaded
    if (req.file) {
      updateData.avatar = `/uploads/${req.file.filename}`;
    }

    const updated = await authService.updateUserProfile(req.user._id, updateData);
    res.status(200).json(updated);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const result = await authService.changeUserPassword(req.user._id, req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(400);
    next(error);
  }
};

const getProfileStatistics = async (req, res, next) => {
  try {
    const stats = await authService.getUserStatistics(req.user._id);
    res.status(200).json(stats);
  } catch (error) {
    next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: 'Please provide email address' });
    }
    // Implement forgot password simulation
    res.status(200).json({
      message: 'Reset instructions have been sent to your email address (simulated)',
    });
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;
    if (!token || !newPassword) {
      return res.status(400).json({ message: 'Token and new password are required' });
    }
    // Implement reset password simulation
    res.status(200).json({
      message: 'Password has been reset successfully (simulated)',
    });
  } catch (error) {
    next(error);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await authService.getAllUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
};

// Notifications Controller methods
const getNotifications = async (req, res, next) => {
  try {
    const list = await Notification.find({ recipient: req.user._id })
      .sort({ createdAt: -1 })
      .limit(50)
      .populate('sender', 'name avatar');
    res.status(200).json(list);
  } catch (error) {
    next(error);
  }
};

const markNotificationRead = async (req, res, next) => {
  try {
    const notif = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipient: req.user._id },
      { read: true },
      { new: true }
    );
    if (!notif) {
      return res.status(404).json({ message: 'Notification not found' });
    }
    res.status(200).json(notif);
  } catch (error) {
    next(error);
  }
};

const markAllNotificationsRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ recipient: req.user._id }, { read: true });
    res.status(200).json({ message: 'All notifications marked as read' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
  getProfile,
  updateProfile,
  changePassword,
  getProfileStatistics,
  forgotPassword,
  resetPassword,
  getUsers,
  getNotifications,
  markNotificationRead,
  markAllNotificationsRead,
};
