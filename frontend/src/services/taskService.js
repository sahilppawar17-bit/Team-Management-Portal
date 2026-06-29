import API from './api';
import {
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
} from '../redux/slices/taskSlice';

export const getTasks = (params = {}) => async (dispatch) => {
  dispatch(taskActionStart());
  try {
    const { data } = await API.get('/tasks', { params });
    dispatch(getTasksSuccess(data));
    return data;
  } catch (error) {
    dispatch(taskActionFailure(error));
    throw error;
  }
};

export const getTaskDetails = (id) => async (dispatch) => {
  dispatch(taskActionStart());
  try {
    const { data } = await API.get(`/tasks/${id}`);
    dispatch(getTaskDetailsSuccess(data));
    return data;
  } catch (error) {
    dispatch(taskActionFailure(error));
    throw error;
  }
};

export const createTask = (taskData) => async (dispatch) => {
  dispatch(taskActionStart());
  try {
    const { data } = await API.post('/tasks', taskData);
    dispatch(createTaskSuccess(data));
    return data;
  } catch (error) {
    dispatch(taskActionFailure(error));
    throw error;
  }
};

export const updateTask = (id, taskData) => async (dispatch) => {
  dispatch(taskActionStart());
  try {
    const { data } = await API.put(`/tasks/${id}`, taskData);
    dispatch(updateTaskSuccess(data));
    return data;
  } catch (error) {
    dispatch(taskActionFailure(error));
    throw error;
  }
};

export const deleteTask = (id) => async (dispatch) => {
  dispatch(taskActionStart());
  try {
    await API.delete(`/tasks/${id}`);
    dispatch(deleteTaskSuccess(id));
  } catch (error) {
    dispatch(taskActionFailure(error));
    throw error;
  }
};

// Comments API
export const getComments = (taskId) => async (dispatch) => {
  try {
    const { data } = await API.get(`/tasks/${taskId}/comments`);
    dispatch(getCommentsSuccess(data));
    return data;
  } catch (error) {
    throw error;
  }
};

export const addComment = (taskId, content) => async (dispatch) => {
  try {
    const { data } = await API.post(`/tasks/${taskId}/comments`, { content });
    dispatch(addCommentSuccess(data));
    return data;
  } catch (error) {
    throw error;
  }
};

export const deleteComment = (taskId, commentId) => async (dispatch) => {
  try {
    await API.delete(`/tasks/${taskId}/comments/${commentId}`);
    dispatch(deleteCommentSuccess(commentId));
  } catch (error) {
    throw error;
  }
};

// Attachments API
export const addAttachment = (taskId, fileFormData) => async (dispatch) => {
  try {
    const { data } = await API.post(`/tasks/${taskId}/attachments`, fileFormData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    dispatch(addAttachmentSuccess(data));
    return data;
  } catch (error) {
    throw error;
  }
};

export const removeAttachment = (taskId, attachmentId) => async (dispatch) => {
  try {
    await API.delete(`/tasks/${taskId}/attachments/${attachmentId}`);
    dispatch(removeAttachmentSuccess(attachmentId));
  } catch (error) {
    throw error;
  }
};
export default {
  getTasks,
  getTaskDetails,
  createTask,
  updateTask,
  deleteTask,
  getComments,
  addComment,
  deleteComment,
  addAttachment,
  removeAttachment,
};
