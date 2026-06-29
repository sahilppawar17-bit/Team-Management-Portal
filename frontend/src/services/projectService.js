import API from './api';
import {
  projectActionStart,
  projectActionFailure,
  getProjectsSuccess,
  getProjectDetailsSuccess,
  createProjectSuccess,
  updateProjectSuccess,
  deleteProjectSuccess,
  archiveProjectSuccess,
  restoreProjectSuccess,
} from '../redux/slices/projectSlice';

export const getProjects = (params = {}) => async (dispatch) => {
  dispatch(projectActionStart());
  try {
    const { data } = await API.get('/projects', { params });
    dispatch(getProjectsSuccess(data));
    return data;
  } catch (error) {
    dispatch(projectActionFailure(error));
    throw error;
  }
};

export const getProjectDetails = (id) => async (dispatch) => {
  dispatch(projectActionStart());
  try {
    const { data } = await API.get(`/projects/${id}`);
    dispatch(getProjectDetailsSuccess(data));
    return data;
  } catch (error) {
    dispatch(projectActionFailure(error));
    throw error;
  }
};

export const createProject = (projectData) => async (dispatch) => {
  dispatch(projectActionStart());
  try {
    const { data } = await API.post('/projects', projectData);
    dispatch(createProjectSuccess(data));
    return data;
  } catch (error) {
    dispatch(projectActionFailure(error));
    throw error;
  }
};

export const updateProject = (id, projectData) => async (dispatch) => {
  dispatch(projectActionStart());
  try {
    const { data } = await API.put(`/projects/${id}`, projectData);
    dispatch(updateProjectSuccess(data));
    return data;
  } catch (error) {
    dispatch(projectActionFailure(error));
    throw error;
  }
};

export const deleteProject = (id) => async (dispatch) => {
  dispatch(projectActionStart());
  try {
    await API.delete(`/projects/${id}`);
    dispatch(deleteProjectSuccess(id));
  } catch (error) {
    dispatch(projectActionFailure(error));
    throw error;
  }
};

export const archiveProject = (id) => async (dispatch) => {
  dispatch(projectActionStart());
  try {
    const { data } = await API.put(`/projects/${id}/archive`);
    dispatch(archiveProjectSuccess(data));
    return data;
  } catch (error) {
    dispatch(projectActionFailure(error));
    throw error;
  }
};

export const restoreProject = (id) => async (dispatch) => {
  dispatch(projectActionStart());
  try {
    const { data } = await API.put(`/projects/${id}/restore`);
    dispatch(restoreProjectSuccess(data));
    return data;
  } catch (error) {
    dispatch(projectActionFailure(error));
    throw error;
  }
};
