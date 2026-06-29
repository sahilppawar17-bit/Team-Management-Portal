const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');
const {
  registerValidator,
  loginValidator,
  updateProfileValidator,
  changePasswordValidator,
} = require('../validators/authValidator');

// Auth endpoints
router.post('/register', registerValidator, authController.register);
router.post('/login', loginValidator, authController.login);
router.post('/logout', protect, authController.logout);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

// User & Profile endpoints
router.get('/profile', protect, authController.getProfile);
router.put('/profile', protect, upload.single('avatar'), updateProfileValidator, authController.updateProfile);
router.put('/change-password', protect, changePasswordValidator, authController.changePassword);
router.get('/statistics', protect, authController.getProfileStatistics);
router.get('/users', protect, authController.getUsers);

// Notification endpoints
router.get('/notifications', protect, authController.getNotifications);
router.put('/notifications/read-all', protect, authController.markAllNotificationsRead);
router.put('/notifications/:id/read', protect, authController.markNotificationRead);

module.exports = router;
