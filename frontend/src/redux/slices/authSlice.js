import { createSlice } from '@reduxjs/toolkit';

const getInitialUser = () => {
  try {
    const saved = localStorage.getItem('smart_task_user');
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    return null;
  }
};

const getInitialToken = () => {
  try {
    return localStorage.getItem('smart_task_token') || null;
  } catch (error) {
    return null;
  }
};

const initialState = {
  user: getInitialUser(),
  token: getInitialToken(),
  isAuthenticated: !!getInitialToken(),
  isLoading: false,
  error: null,
  notifications: [],
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    authStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    authSuccess: (state, action) => {
      state.isLoading = false;
      state.user = action.payload;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      state.error = null;
      localStorage.setItem('smart_task_user', JSON.stringify(action.payload));
      localStorage.setItem('smart_task_token', action.payload.token);
    },
    authFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    updateProfileSuccess: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem('smart_task_user', JSON.stringify(state.user));
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.error = null;
      state.notifications = [];
      localStorage.removeItem('smart_task_user');
      localStorage.removeItem('smart_task_token');
    },
    setNotifications: (state, action) => {
      state.notifications = action.payload;
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },
    markNotificationReadSuccess: (state, action) => {
      const idx = state.notifications.findIndex((n) => n._id === action.payload._id);
      if (idx !== -1) {
        state.notifications[idx].read = true;
      }
    },
    markAllNotificationsReadSuccess: (state) => {
      state.notifications.forEach((n) => {
        n.read = true;
      });
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const {
  authStart,
  authSuccess,
  authFailure,
  updateProfileSuccess,
  logout,
  setNotifications,
  addNotification,
  markNotificationReadSuccess,
  markAllNotificationsReadSuccess,
  clearAuthError,
} = authSlice.actions;

export default authSlice.reducer;
