import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, CheckSquare, AlignLeft, User, Flag, Clock } from 'lucide-react';

// Zod Task Form validation
const taskSchema = z.object({
  title: z.string().min(1, 'Task title is required').max(150, 'Title cannot exceed 150 characters'),
  description: z.string().optional().or(z.literal('')),
  assignedTo: z.string().optional().or(z.literal('')),
  status: z.enum(['todo', 'in-progress', 'completed', 'cancelled']),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  dueDate: z.string().min(1, 'Due date is required'),
});

const TaskForm = ({ initialValues, projectMembers = [], onSubmit, onClose }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: initialValues?.title || '',
      description: initialValues?.description || '',
      assignedTo: initialValues?.assignedTo?._id || initialValues?.assignedTo || '',
      status: initialValues?.status || 'todo',
      priority: initialValues?.priority || 'medium',
      dueDate: initialValues?.dueDate ? new Date(initialValues.dueDate).toISOString().split('T')[0] : '',
    },
  });

  const handleFormSubmit = (data) => {
    // Send clean empty string as undefined to allow Mongo default null checks
    const payload = {
      ...data,
      assignedTo: data.assignedTo || null,
    };
    onSubmit(payload);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
          {initialValues ? 'Modify Task Details' : 'Add Task to Board'}
        </h3>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Task Form inputs */}
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        
        {/* Title */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Task Title</label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. Design Dashboard Prototypes"
              {...register('title')}
              className={`w-full rounded-xl border bg-slate-50 dark:bg-slate-900 py-2.5 pl-10 pr-4 text-xs outline-none transition-all focus:bg-white dark:focus:bg-slate-950 ${
                errors.title
                  ? 'border-red-500/80 focus:border-red-500'
                  : 'border-slate-205 dark:border-slate-800 focus:border-indigo-500'
              }`}
            />
            <CheckSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          </div>
          {errors.title && (
            <p className="text-[10px] font-medium text-red-400">{errors.title.message}</p>
          )}
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Description</label>
          <textarea
            placeholder="Outline subtasks, API paths, and design asset requirements..."
            rows={3}
            {...register('description')}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-850 bg-slate-50 dark:bg-slate-900 py-2.5 px-3 text-xs outline-none transition-all focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550"
          />
        </div>

        {/* Grid for parameters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Status */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Workflow status</label>
            <select
              {...register('status')}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 py-2.5 px-3 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 cursor-pointer"
            >
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Priority */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Priority level</label>
            <div className="relative">
              <select
                {...register('priority')}
                className="w-full rounded-xl border border-slate-250 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 py-2.5 pl-9 pr-3 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 cursor-pointer"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
              <Flag className="absolute left-3 top-3.5 h-3.5 w-3.5 text-slate-400" />
            </div>
          </div>

          {/* Assignee */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Assign To</label>
            <div className="relative">
              <select
                {...register('assignedTo')}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 py-2.5 pl-9 pr-3 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 cursor-pointer text-slate-700 dark:text-slate-300"
              >
                <option value="">Unassigned</option>
                {projectMembers.map((member) => (
                  <option key={member._id} value={member._id}>
                    {member.name}
                  </option>
                ))}
              </select>
              <User className="absolute left-3 top-3.5 h-3.5 w-3.5 text-slate-400" />
            </div>
          </div>

          {/* Due Date */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Due Date</label>
            <div className="relative">
              <input
                type="date"
                {...register('dueDate')}
                className={`w-full rounded-xl border bg-slate-50 dark:bg-slate-900 py-2.5 pl-10 pr-4 text-xs outline-none transition-all focus:bg-white dark:focus:bg-slate-950 ${
                  errors.dueDate
                    ? 'border-red-500/80 focus:border-red-500'
                    : 'border-slate-205 dark:border-slate-800 focus:border-indigo-500'
                }`}
              />
              <Clock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
            </div>
            {errors.dueDate && (
              <p className="text-[10px] font-medium text-red-400">{errors.dueDate.message}</p>
            )}
          </div>

        </div>

        {/* Actions panel */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 dark:border-slate-800 px-4.5 py-2.5 text-xs font-semibold text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900 transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4.5 py-2.5 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
          >
            {initialValues ? 'Save Task' : 'Add Task'}
          </button>
        </div>

      </form>

    </div>
  );
};

export default TaskForm;
