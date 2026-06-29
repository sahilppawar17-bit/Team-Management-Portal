import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tasks: [],
  currentTask: null,
  comments: [],
  total: 0,
  page: 1,
  pages: 1,
  isLoading: false,
  error: null,
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    taskActionStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    taskActionFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    getTasksSuccess: (state, action) => {
      state.isLoading = false;
      state.tasks = action.payload.tasks;
      state.total = action.payload.total;
      state.page = action.payload.page;
      state.pages = action.payload.pages;
      state.error = null;
    },
    getTaskDetailsSuccess: (state, action) => {
      state.isLoading = false;
      state.currentTask = action.payload;
      state.error = null;
    },
    createTaskSuccess: (state, action) => {
      state.isLoading = false;
      state.tasks.unshift(action.payload);
      state.error = null;
    },
    updateTaskSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.tasks.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
      if (state.currentTask && state.currentTask._id === action.payload._id) {
        state.currentTask = action.payload;
      }
      state.error = null;
    },
    deleteTaskSuccess: (state, action) => {
      state.isLoading = false;
      state.tasks = state.tasks.filter((t) => t._id !== action.payload);
      if (state.currentTask && state.currentTask._id === action.payload) {
        state.currentTask = null;
      }
      state.error = null;
    },
    // Comments
    getCommentsSuccess: (state, action) => {
      state.comments = action.payload;
    },
    addCommentSuccess: (state, action) => {
      state.comments.push(action.payload);
    },
    deleteCommentSuccess: (state, action) => {
      state.comments = state.comments.filter((c) => c._id !== action.payload);
    },
    // Attachments
    addAttachmentSuccess: (state, action) => {
      if (state.currentTask) {
        state.currentTask.attachments.push(action.payload);
      }
    },
    removeAttachmentSuccess: (state, action) => {
      if (state.currentTask) {
        state.currentTask.attachments = state.currentTask.attachments.filter(
          (att) => att._id !== action.payload
        );
      }
    },
    clearTaskError: (state) => {
      state.error = null;
    },
    clearCurrentTask: (state) => {
      state.currentTask = null;
      state.comments = [];
    },
  },
});

export const {
  taskActionStart,
  taskActionFailure,
  getTasksSuccess,
  getTaskDetailsSuccess,
  createTaskSuccess,
  updateTaskSuccess,
  deleteTaskSuccess,
  getCommentsSuccess,
  addCommentSuccess,
  deleteCommentSuccess,
  addAttachmentSuccess,
  removeAttachmentSuccess,
  clearTaskError,
  clearCurrentTask,
} = taskSlice.actions;

export default taskSlice.reducer;
