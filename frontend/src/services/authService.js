import API from './api';
import {
  authStart,
  authSuccess,
  authFailure,
  updateProfileSuccess,
  logout,
  setNotifications,
  addNotification,
  markNotificationReadSuccess,
  markAllNotificationsReadSuccess,
} from '../redux/slices/authSlice';

export const login = (credentials) => async (dispatch) => {
  dispatch(authStart());
  try {
    const { data } = await API.post('/auth/login', credentials);
    dispatch(authSuccess(data));
    return data;
  } catch (error) {
    dispatch(authFailure(error));
    throw error;
  }
};

export const register = (userData) => async (dispatch) => {
  dispatch(authStart());
  try {
    const { data } = await API.post('/auth/register', userData);
    dispatch(authSuccess(data));
    return data;
  } catch (error) {
    dispatch(authFailure(error));
    throw error;
  }
};

export const performLogout = () => async (dispatch) => {
  try {
    await API.post('/auth/logout');
  } catch (error) {
    // Continue logout anyway
  } finally {
    dispatch(logout());
  }
};

export const getProfile = () => async (dispatch) => {
  dispatch(authStart());
  try {
    const { data } = await API.get('/auth/profile');
    // Save updated user data
    const token = localStorage.getItem('smart_task_token');
    dispatch(authSuccess({ ...data, token }));
    return data;
  } catch (error) {
    dispatch(authFailure(error));
    throw error;
  }
};

export const updateProfile = (formData) => async (dispatch) => {
  dispatch(authStart());
  try {
    const { data } = await API.put('/auth/profile', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    dispatch(updateProfileSuccess(data));
    return data;
  } catch (error) {
    dispatch(authFailure(error));
    throw error;
  }
};

export const changePassword = (passwords) => async (dispatch) => {
  dispatch(authStart());
  try {
    const { data } = await API.put('/auth/change-password', passwords);
    return data;
  } catch (error) {
    dispatch(authFailure(error));
    throw error;
  }
};

export const forgotPassword = (email) => async () => {
  try {
    const { data } = await API.post('/auth/forgot-password', { email });
    return data;
  } catch (error) {
    throw error;
  }
};

export const resetPassword = (payload) => async () => {
  try {
    const { data } = await API.post('/auth/reset-password', payload);
    return data;
  } catch (error) {
    throw error;
  }
};

export const fetchProfileStats = async () => {
  try {
    const { data } = await API.get('/auth/statistics');
    return data;
  } catch (error) {
    throw error;
  }
};

export const fetchAllUsers = () => async () => {
  try {
    const { data } = await API.get('/auth/users');
    return data;
  } catch (error) {
    throw error;
  }
};

// Notifications Service Actions
export const fetchNotifications = () => async (dispatch) => {
  try {
    const { data } = await API.get('/auth/notifications');
    dispatch(setNotifications(data));
    return data;
  } catch (error) {
    throw error;
  }
};

export const markNotificationRead = (notifId) => async (dispatch) => {
  try {
    const { data } = await API.put(`/auth/notifications/${notifId}/read`);
    dispatch(markNotificationReadSuccess(data));
    return data;
  } catch (error) {
    throw error;
  }
};

export const markAllNotificationsRead = () => async (dispatch) => {
  try {
    const { data } = await API.put('/auth/notifications/read-all');
    dispatch(markAllNotificationsReadSuccess());
    return data;
  } catch (error) {
    throw error;
  }
};
