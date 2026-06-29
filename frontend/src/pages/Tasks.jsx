import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getTasks, updateTask, deleteTask, getTaskDetails } from '../services/taskService';
import { getProjects } from '../services/projectService';
import TaskList from '../components/task/TaskList';
import TaskTable from '../components/task/TaskTable';
import TaskForm from '../components/task/TaskForm';
import CommentSection from '../components/task/CommentSection';
import { TableSkeleton } from '../components/common/Loader';
import {
  List,
  Table as TableIcon,
  Search,
  Filter,
  Download,
  Printer,
  ChevronLeft,
  ChevronRight,
  Folder,
  Calendar,
  X,
  FileText
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Tasks = () => {
  const dispatch = useDispatch();
  const { tasks, total, page, pages, isLoading } = useSelector((state) => state.tasks);
  const { projects } = useSelector((state) => state.projects);

  const [viewMode, setViewMode] = useState('list'); // list or table
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sort, setSort] = useState('newest'); // newest, oldest, dueDate, priority
  const [currentPage, setCurrentPage] = useState(1);

  // Modals/Drawers details
  const [taskFormOpen, setTaskFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [detailTaskOpen, setDetailTaskOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  // Fetch initial filters data
  useEffect(() => {
    dispatch(getProjects({ limit: 100 }));
  }, [dispatch]);

  // Query tasks on parameter changes
  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasks();
    }, 300);
    return () => clearTimeout(timer);
  }, [search, projectFilter, statusFilter, priorityFilter, sort, currentPage]);

  const loadTasks = () => {
    dispatch(
      getTasks({
        search: search.trim(),
        project: projectFilter,
        status: statusFilter,
        priority: priorityFilter,
        sort,
        page: currentPage,
        limit: 10,
      })
    );
  };

  const handleEditTaskClick = (task) => {
    setEditingTask(task);
    setTaskFormOpen(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingTask) {
        await dispatch(updateTask(editingTask._id, formData));
        toast.success('Task details updated.');
        setTaskFormOpen(false);
        loadTasks();
      }
    } catch (err) {
      toast.error('Failed to save task.');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Delete this task?')) {
      try {
        await dispatch(deleteTask(taskId));
        toast.success('Task deleted successfully.');
        setDetailTaskOpen(false);
        loadTasks();
      } catch (err) {
        toast.error('Could not delete task.');
      }
    }
  };

  const handleViewTaskDetails = async (taskId) => {
    try {
      const details = await dispatch(getTaskDetails(taskId));
      setSelectedTask(details);
      setDetailTaskOpen(true);
    } catch (err) {
      toast.error('Could not fetch task description.');
    }
  };

  // CSV Export utility
  const handleExportCSV = () => {
    if (tasks.length === 0) {
      toast.error('No task entries available to export.');
      return;
    }

    const headers = ['Task ID', 'Title', 'Description', 'Project', 'Assignee', 'Status', 'Priority', 'Due Date'];
    const rows = tasks.map((t) => [
      t._id,
      `"${t.title.replace(/"/g, '""')}"`,
      `"${(t.description || '').replace(/"/g, '""')}"`,
      `"${t.project?.name || ''}"`,
      `"${t.assignedTo?.name || 'Unassigned'}"`,
      t.status,
      t.priority,
      t.dueDate ? new Date(t.dueDate).toISOString().split('T')[0] : '',
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SmartTask_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('CSV downloaded successfully.');
  };

  // Print PDF utility
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12 print:p-0 print:space-y-4">
      
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-850 dark:text-slate-100 flex items-center gap-2">
            Work Plan & Tasks
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Global review panel of milestones and task assignments.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-650 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all"
            title="Export CSV spreadsheet"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={handlePrintPDF}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-650 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 transition-all"
            title="Print task summary report"
          >
            <Printer className="h-4 w-4" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-4 rounded-2xl bg-white border border-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800/80 backdrop-blur-md shadow-sm print:hidden">
        
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2 pl-9 pr-4 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 transition-all"
          />
          <Search className="absolute left-3 top-3.5 h-3.5 w-3.5 text-slate-400" />
        </div>

        {/* Project Select */}
        <div className="flex items-center gap-2">
          <Folder className="h-4 w-4 text-slate-400 shrink-0" />
          <select
            value={projectFilter}
            onChange={(e) => {
              setProjectFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2 px-2.5 text-xs outline-none cursor-pointer"
          >
            <option value="">All Projects</option>
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {/* Status Select */}
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-slate-405 shrink-0" />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2 px-2.5 text-xs outline-none cursor-pointer"
          >
            <option value="">All Statuses</option>
            <option value="todo">Todo</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2 px-2.5 text-xs outline-none cursor-pointer"
          >
            <option value="newest">Sort: Newest</option>
            <option value="oldest">Sort: Oldest</option>
            <option value="dueDate">Sort: Due Date</option>
            <option value="priority">Sort: Priority</option>
          </select>
        </div>

        {/* View Mode Toggle buttons */}
        <div className="flex items-center justify-end gap-1.5 px-2">
          <button
            onClick={() => setViewMode('list')}
            className={`rounded-lg p-2 transition-all ${
              viewMode === 'list'
                ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400'
                : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
            }`}
            title="List view mode"
          >
            <List className="h-4 w-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`rounded-lg p-2 transition-all ${
              viewMode === 'table'
                ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400'
                : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
            }`}
            title="Table view mode"
          >
            <TableIcon className="h-4 w-4" />
          </button>
        </div>

      </div>

      {/* Printing Layout Header */}
      <div className="hidden print:block text-slate-950 border-b-2 border-slate-800 pb-2 mb-4">
        <h1 className="text-xl font-bold">Smart Task Portal - Tasks Summary Report</h1>
        <p className="text-[10px] text-slate-500">Generated on {new Date().toLocaleString()}</p>
      </div>

      {/* Main tasks list render */}
      {isLoading ? (
        <TableSkeleton />
      ) : tasks.length === 0 ? (
        <div className="rounded-3xl border border-slate-205 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center shadow-sm">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">No tasks found</h3>
          <p className="text-slate-400 text-xs mt-1">Adjust filters or search queries to discover tasks.</p>
        </div>
      ) : viewMode === 'list' ? (
        <TaskList
          tasks={tasks}
          onEdit={handleEditTaskClick}
          onDelete={handleDeleteTask}
          onViewDetails={handleViewTaskDetails}
        />
      ) : (
        <TaskTable
          tasks={tasks}
          onEdit={handleEditTaskClick}
          onDelete={handleDeleteTask}
          onViewDetails={handleViewTaskDetails}
        />
      )}

      {/* Pagination Controls */}
      {pages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-805 pt-5 text-xs text-slate-400 font-semibold select-none print:hidden">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-40 transition-all cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(pages, currentPage + 1))}
            disabled={currentPage === pages}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-slate-900 disabled:opacity-40 transition-all cursor-pointer"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Edit Form Modal Drawer */}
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
              projectMembers={projects.find((p) => p._id === editingTask?.project?._id)?.members || []}
              onSubmit={handleFormSubmit}
              onClose={() => setTaskFormOpen(false)}
            />
          </motion.div>
        </div>
      )}

      {/* Detailed Viewer Drawer */}
      {detailTaskOpen && selectedTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/20 dark:bg-slate-950/40 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="w-full max-w-xl h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 overflow-y-auto flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase select-none">
                  Global Task Inspector
                </span>
                <button
                  onClick={() => setDetailTaskOpen(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Title & description */}
              <div className="py-5 space-y-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2.5">
                  <span className="font-bold text-base text-slate-800 dark:text-slate-100">{selectedTask.title}</span>
                  <span className="rounded-full px-2.5 py-0.5 text-[9px] font-extrabold capitalize bg-slate-55 dark:bg-slate-800 border dark:border-slate-700">
                    {selectedTask.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {selectedTask.description || 'No description available.'}
                </p>
              </div>

              {/* Assignee & Dates info */}
              <div className="grid grid-cols-2 gap-4 py-5 border-b border-slate-100 dark:border-slate-800 text-[11px] font-medium leading-tight">
                <div>
                  <span className="text-slate-400 block mb-1">Assigned Worker</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {selectedTask.assignedTo?.name || 'Unassigned'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block mb-1">Due Date</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {selectedTask.dueDate ? new Date(selectedTask.dueDate).toLocaleDateString() : 'No date'}
                  </span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="py-5">
                <CommentSection taskId={selectedTask._id} />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setDetailTaskOpen(false)}
                className="rounded-xl border border-slate-200 dark:border-slate-805 px-5 py-2.5 text-xs font-bold text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900 transition-all"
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

export default Tasks;
