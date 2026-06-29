import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  projects: [],
  currentProject: null,
  currentProjectStats: null,
  total: 0,
  page: 1,
  pages: 1,
  isLoading: false,
  error: null,
};

const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    projectActionStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    projectActionFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
    getProjectsSuccess: (state, action) => {
      state.isLoading = false;
      state.projects = action.payload.projects;
      state.total = action.payload.total;
      state.page = action.payload.page;
      state.pages = action.payload.pages;
      state.error = null;
    },
    getProjectDetailsSuccess: (state, action) => {
      state.isLoading = false;
      state.currentProject = action.payload.project;
      state.currentProjectStats = action.payload.stats;
      state.error = null;
    },
    createProjectSuccess: (state, action) => {
      state.isLoading = false;
      state.projects.unshift(action.payload);
      state.error = null;
    },
    updateProjectSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.projects.findIndex((p) => p._id === action.payload._id);
      if (index !== -1) {
        state.projects[index] = { ...state.projects[index], ...action.payload };
      }
      if (state.currentProject && state.currentProject._id === action.payload._id) {
        state.currentProject = { ...state.currentProject, ...action.payload };
      }
      state.error = null;
    },
    deleteProjectSuccess: (state, action) => {
      state.isLoading = false;
      state.projects = state.projects.filter((p) => p._id !== action.payload);
      if (state.currentProject && state.currentProject._id === action.payload) {
        state.currentProject = null;
        state.currentProjectStats = null;
      }
      state.error = null;
    },
    archiveProjectSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.projects.findIndex((p) => p._id === action.payload._id);
      if (index !== -1) {
        state.projects[index].status = 'archived';
      }
      if (state.currentProject && state.currentProject._id === action.payload._id) {
        state.currentProject.status = 'archived';
      }
      state.error = null;
    },
    restoreProjectSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.projects.findIndex((p) => p._id === action.payload._id);
      if (index !== -1) {
        state.projects[index].status = 'active';
      }
      if (state.currentProject && state.currentProject._id === action.payload._id) {
        state.currentProject.status = 'active';
      }
      state.error = null;
    },
    clearProjectError: (state) => {
      state.error = null;
    },
    clearCurrentProject: (state) => {
      state.currentProject = null;
      state.currentProjectStats = null;
    },
  },
});

export const {
  projectActionStart,
  projectActionFailure,
  getProjectsSuccess,
  getProjectDetailsSuccess,
  createProjectSuccess,
  updateProjectSuccess,
  deleteProjectSuccess,
  archiveProjectSuccess,
  restoreProjectSuccess,
  clearProjectError,
  clearCurrentProject,
} = projectSlice.actions;

export default projectSlice.reducer;
