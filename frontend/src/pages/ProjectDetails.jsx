import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { getProjectDetails } from '../services/projectService';
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTaskDetails,
  addAttachment,
  removeAttachment
} from '../services/taskService';
import { clearCurrentTask } from '../redux/slices/taskSlice';
import TaskBoard from '../components/task/TaskBoard';
import TaskList from '../components/task/TaskList';
import TaskCalendar from '../components/task/TaskCalendar';
import TaskTable from '../components/task/TaskTable';
import ProjectStats from '../components/project/ProjectStats';
import TaskForm from '../components/task/TaskForm';
import CommentSection from '../components/task/CommentSection';
import { TableSkeleton } from '../components/common/Loader';
import {
  KanbanSquare,
  List,
  CalendarDays,
  Table as TableIcon,
  BarChart2,
  Plus,
  Paperclip,
  Trash2,
  Download,
  Loader2,
  X,
  FileText
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const ProjectDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { currentProject, currentProjectStats, isLoading: projectLoading } = useSelector((state) => state.projects);
  const { tasks, currentTask, isLoading: tasksLoading } = useSelector((state) => state.tasks);

  const [activeTab, setActiveTab] = useState('kanban'); // kanban, list, calendar, table, stats
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [selectedTaskStatus, setSelectedTaskStatus] = useState('todo');
  const [detailTaskOpen, setDetailTaskOpen] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(getProjectDetails(id));
      dispatch(getTasks({ project: id, limit: 100 }));
    }
  }, [id, dispatch]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleAddTaskClick = (status) => {
    setSelectedTaskStatus(status || 'todo');
    setEditingTask(null);
    setTaskFormOpen(true);
  };

  const handleEditTaskClick = (task) => {
    setEditingTask(task);
    setTaskFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingTask) {
        // Edit Mode
        await dispatch(updateTask(editingTask._id, formData));
        toast.success('Task details updated.');
      } else {
        // Create Mode
        const payload = { ...formData, project: id, status: selectedTaskStatus };
        await dispatch(createTask(payload));
        toast.success('Task added to project.');
      }
      setTaskFormOpen(false);
      // Reload stats & tasks
      dispatch(getProjectDetails(id));
      dispatch(getTasks({ project: id, limit: 100 }));
    } catch (err) {
      toast.error(err || 'Failed to submit task form.');
    }
  };

  const handleTaskStatusChange = async (taskId, newStatus) => {
    try {
      await dispatch(updateTask(taskId, { status: newStatus }));
      toast.success('Task status updated.');
      // Reload stats & tasks
      dispatch(getProjectDetails(id));
      dispatch(getTasks({ project: id, limit: 100 }));
    } catch (err) {
      toast.error('Could not move task.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Delete this task?')) {
      try {
        await dispatch(deleteTask(taskId));
        toast.success('Task deleted successfully.');
        setDetailTaskOpen(false);
        // Reload stats & tasks
        dispatch(getProjectDetails(id));
        dispatch(getTasks({ project: id, limit: 100 }));
      } catch (err) {
        toast.error('Could not delete task.');
      }
    }
  };

  const handleViewTaskDetails = async (taskId) => {
    try {
      await dispatch(getTaskDetails(taskId));
      setDetailTaskOpen(true);
    } catch (err) {
      toast.error('Could not fetch task description.');
    }
  };

  const handleCloseDetailPanel = () => {
    setDetailTaskOpen(false);
    dispatch(clearCurrentTask());
  };

  // Upload attachment Handler
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    try {
      setUploading(true);
      await dispatch(addAttachment(currentTask._id, formData));
      toast.success('Attachment uploaded successfully.');
      // Reload details
      dispatch(getTaskDetails(currentTask._id));
    } catch (err) {
      toast.error(err || 'Failed to attach file.');
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveAttachment = async (attachmentId) => {
    if (window.confirm('Remove this attachment?')) {
      try {
        await dispatch(removeAttachment(currentTask._id, attachmentId));
        toast.success('Attachment removed.');
        // Reload details
        dispatch(getTaskDetails(currentTask._id));
      } catch (err) {
        toast.error('Could not remove file.');
      }
    }
  };

  // Project Members lists includes the owner too
  const allProjectMembers = currentProject
    ? [currentProject.owner, ...(currentProject.members || [])].filter(Boolean)
    : [];

  const tabItems = [
    { id: 'kanban', name: 'Kanban Board', icon: KanbanSquare },
    { id: 'list', name: 'List View', icon: List },
    { id: 'calendar', name: 'Calendar View', icon: CalendarDays },
    { id: 'table', name: 'Table View', icon: TableIcon },
    { id: 'stats', name: 'Statistics', icon: BarChart2 },
  ];

  if (projectLoading || !currentProject) {
    return <TableSkeleton />;
  }

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-205/50 dark:border-slate-850/40 select-none">
        <div>
          <h2 className="text-xl font-black text-slate-800 dark:text-slate-100 uppercase tracking-tight">
            {currentProject.name}
          </h2>
          <p className="text-slate-400 text-xs mt-1 leading-relaxed">
            {currentProject.description || 'Manage tasks, assign milestones, and coordinate workflows.'}
          </p>
        </div>

        <button
          onClick={() => handleAddTaskClick('todo')}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-750 text-white font-semibold text-xs px-4 py-2.5 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      {/* Tabs list Header bar */}
      <div className="flex border-b border-slate-200 dark:border-slate-805 overflow-x-auto gap-2.5 pb-0.5">
        {tabItems.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`flex items-center gap-2 px-4.5 py-3 border-b-2 text-xs font-semibold whitespace-nowrap transition-all select-none ${
                isActive
                  ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                  : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-205'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Dynamic Tabs View render */}
      <div className="pt-2">
        {activeTab === 'kanban' && (
          <TaskBoard
            tasks={tasks}
            onStatusChange={handleTaskStatusChange}
            onAddTask={handleAddTaskClick}
            onEdit={handleEditTaskClick}
            onDelete={handleDeleteTask}
            onViewDetails={handleViewTaskDetails}
          />
        )}
        {activeTab === 'list' && (
          <TaskList
            tasks={tasks}
            onEdit={handleEditTaskClick}
            onDelete={handleDeleteTask}
            onViewDetails={handleViewTaskDetails}
          />
        )}
        {activeTab === 'calendar' && (
          <TaskCalendar
            tasks={tasks}
            onViewDetails={handleViewTaskDetails}
          />
        )}
        {activeTab === 'table' && (
          <TaskTable
            tasks={tasks}
            onEdit={handleEditTaskClick}
            onDelete={handleDeleteTask}
            onViewDetails={handleViewTaskDetails}
          />
        )}
        {activeTab === 'stats' && (
          <ProjectStats
            stats={currentProjectStats}
            members={currentProject.members}
          />
        )}
      </div>

      {/* TaskForm Slide-over drawer */}
      {taskFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/20 dark:bg-slate-950/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="w-full max-w-lg h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-850 p-6 overflow-y-auto"
          >
            <TaskForm
              initialValues={editingTask}
              projectMembers={allProjectMembers}
              onSubmit={handleFormSubmit}
              onClose={() => setTaskFormOpen(false)}
            />
          </motion.div>
        </div>
      )}

      {/* Detailed Task View Drawer */}
      {detailTaskOpen && currentTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/20 dark:bg-slate-950/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="w-full max-w-xl h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 overflow-y-auto flex flex-col justify-between"
          >
            {/* Header info */}
            <div>
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase select-none">
                  Task Workspace details
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setDetailTaskOpen(false);
                      handleEditTaskClick(currentTask);
                    }}
                    className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-[10px] font-bold text-slate-650 hover:bg-slate-50 dark:hover:bg-slate-950/40 transition-colors"
                  >
                    Modify
                  </button>
                  <button
                    onClick={handleCloseDetailPanel}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>

              {/* Title & priority */}
              <div className="py-5 space-y-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-base text-slate-800 dark:text-slate-100">{currentTask.title}</span>
                  <span className="rounded-full px-2 py-0.5 text-[9px] font-extrabold capitalize bg-slate-100 border border-slate-200 dark:bg-slate-800 dark:border-slate-700">
                    {currentTask.priority} priority
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {currentTask.description || 'No description provided.'}
                </p>
              </div>

              {/* Assignee & Dates info */}
              <div className="grid grid-cols-2 gap-4 py-5 border-b border-slate-100 dark:border-slate-800 text-[11px] font-medium leading-tight">
                <div>
                  <span className="text-slate-450 block mb-1">Assigned Worker</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {currentTask.assignedTo?.name || 'Unassigned'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-450 block mb-1">Due Date</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {currentTask.dueDate ? new Date(currentTask.dueDate).toLocaleDateString() : 'No date'}
                  </span>
                </div>
              </div>

              {/* Attachments Section */}
              <div className="py-5 border-b border-slate-100 dark:border-slate-800 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Paperclip className="h-4 w-4 text-indigo-500" />
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">Files & Attachments</span>
                  </div>
                  
                  <label className="text-[10px] font-bold text-indigo-500 hover:underline cursor-pointer flex items-center gap-1">
                    {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                    <span>Attach file</span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileUpload}
                      disabled={uploading}
                    />
                  </label>
                </div>

                <div className="space-y-2 overflow-y-auto max-h-28 pr-1">
                  {(!currentTask.attachments || currentTask.attachments.length === 0) ? (
                    <p className="text-[10px] text-slate-400">No attachments uploaded yet.</p>
                  ) : (
                    currentTask.attachments.map((att) => (
                      <div
                        key={att._id}
                        className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-900 text-[10px] font-semibold"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="h-4 w-4 text-slate-400 shrink-0" />
                          <span className="text-slate-700 dark:text-slate-300 truncate max-w-[180px]">
                            {att.fileName}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <a
                            href={`http://localhost:5000${att.fileUrl}`}
                            download={att.fileName}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded p-1 hover:bg-slate-200 dark:hover:bg-slate-850 text-indigo-550"
                            title="Download file"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </a>
                          <button
                            onClick={() => handleRemoveAttachment(att._id)}
                            className="rounded p-1 hover:bg-red-50 text-red-500"
                            title="Remove attachment"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Discussions Comments feed section */}
              <div className="py-5">
                <CommentSection taskId={currentTask._id} />
              </div>

            </div>

            {/* Bottom Actions footer */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={handleCloseDetailPanel}
                className="rounded-xl border border-slate-200 dark:border-slate-800 px-5 py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900 transition-all"
              >
                Close Drawer
              </button>
            </div>

          </motion.div>
        </div>
      )}

    </div>
  );
};

export default ProjectDetails;
