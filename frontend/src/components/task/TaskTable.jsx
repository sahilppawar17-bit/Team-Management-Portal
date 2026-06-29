import React from 'react';
import { Calendar, Edit, Trash2, User } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskTable = ({ tasks, onEdit, onDelete, onViewDetails }) => {
  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600 bg-red-50 dark:bg-red-950/20 dark:text-red-400';
      case 'high':
        return 'text-amber-600 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400';
      case 'medium':
        return 'text-blue-600 bg-blue-50 dark:bg-blue-950/20 dark:text-blue-450';
      default:
        return 'text-slate-500 bg-slate-50 dark:bg-slate-900 dark:text-slate-400';
    }
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400';
      case 'in-progress':
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400';
      case 'cancelled':
        return 'bg-red-50 text-red-705 dark:bg-red-950/20 dark:text-red-450';
      default:
        return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/20 dark:text-indigo-400';
    }
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200/50 bg-white shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
      <table className="w-full text-left text-xs border-collapse">
        
        {/* Table Header */}
        <thead className="bg-slate-50/50 dark:bg-slate-950/20 text-slate-400 font-bold border-b border-slate-100 dark:border-slate-850">
          <tr>
            <th className="p-4 select-none">Task Title</th>
            <th className="p-4 select-none">Project</th>
            <th className="p-4 select-none">Assigned To</th>
            <th className="p-4 select-none">Due Date</th>
            <th className="p-4 select-none">Priority</th>
            <th className="p-4 select-none">Status</th>
            <th className="p-4 select-none text-right">Actions</th>
          </tr>
        </thead>
        
        {/* Table Body */}
        <tbody className="divide-y divide-slate-100 dark:divide-slate-850">
          {tasks.map((task) => (
            <tr
              key={task._id}
              onClick={() => onViewDetails(task._id)}
              className="hover:bg-slate-50/30 dark:hover:bg-slate-850/20 transition-colors cursor-pointer group"
            >
              {/* Title */}
              <td className="p-4 font-semibold text-slate-850 dark:text-slate-205 max-w-[200px] truncate">
                {task.title}
              </td>
              
              {/* Project */}
              <td className="p-4 text-slate-500 dark:text-slate-400 truncate max-w-[120px]">
                {task.project?.name || 'Workspace Project'}
              </td>
              
              {/* Assignee */}
              <td className="p-4">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-[9px] text-slate-550 overflow-hidden border border-slate-200 dark:border-slate-805">
                    {task.assignedTo?.avatar ? (
                      <img
                        src={task.assignedTo.avatar.startsWith('http') ? task.assignedTo.avatar : `http://localhost:5000${task.assignedTo.avatar}`}
                        alt={task.assignedTo?.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(task.assignedTo?.name)}&background=6366f1&color=fff`;
                        }}
                      />
                    ) : task.assignedTo?.name ? (
                      task.assignedTo.name.charAt(0).toUpperCase()
                    ) : (
                      <User className="h-3 w-3 text-slate-400" />
                    )}
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 truncate max-w-[90px]">
                    {task.assignedTo?.name || 'Unassigned'}
                  </span>
                </div>
              </td>
              
              {/* Due Date */}
              <td className="p-4 text-slate-550 dark:text-slate-400">
                <div className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}</span>
                </div>
              </td>
              
              {/* Priority */}
              <td className="p-4">
                <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold capitalize ${getPriorityStyle(task.priority)}`}>
                  {task.priority}
                </span>
              </td>
              
              {/* Status */}
              <td className="p-4">
                <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold capitalize ${getStatusStyle(task.status)}`}>
                  {task.status}
                </span>
              </td>
              
              {/* Actions */}
              <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => onEdit(task)}
                    className="rounded p-1 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 text-slate-400"
                    title="Edit Task"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onDelete(task._id)}
                    className="rounded p-1 hover:bg-red-50 hover:text-red-650 dark:hover:bg-red-950/20 text-slate-400"
                    title="Delete Task"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>

            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default TaskTable;
