import React from 'react';
import { Calendar, AlertCircle, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskList = ({ tasks, onEdit, onDelete, onViewDetails }) => {
  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-450';
      case 'in-progress':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/20 dark:text-amber-450';
      case 'cancelled':
        return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/20 dark:text-red-450';
      default:
        return 'bg-indigo-50 text-indigo-750 border-indigo-200 dark:bg-indigo-950/20 dark:text-indigo-400';
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-650 bg-red-100/50 dark:text-red-400';
      case 'high':
        return 'text-amber-650 bg-amber-100/50 dark:text-amber-400';
      case 'medium':
        return 'text-blue-650 bg-blue-100/50 dark:text-blue-450';
      default:
        return 'text-slate-500 bg-slate-100/50 dark:text-slate-400';
    }
  };

  return (
    <div className="space-y-3">
      {tasks.map((task, idx) => {
        const isOverdue =
          task.dueDate &&
          new Date(task.dueDate) < new Date() &&
          task.status !== 'completed';

        return (
          <motion.div
            key={task._id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: idx * 0.03 }}
            onClick={() => onViewDetails(task._id)}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4.5 rounded-2xl border border-slate-200/50 bg-white shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
          >
            {/* Title, details & status */}
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <span className={`h-2.5 w-2.5 rounded-full mt-1.5 shrink-0 ${
                task.status === 'completed' ? 'bg-emerald-500' :
                task.status === 'in-progress' ? 'bg-amber-500' :
                task.status === 'cancelled' ? 'bg-red-500' :
                'bg-indigo-500'
              }`} />
              
              <div className="min-w-0 space-y-1">
                <p className="font-bold text-xs text-slate-800 dark:text-slate-100 group-hover:text-indigo-650 dark:group-hover:text-indigo-400 transition-colors truncate">
                  {task.title}
                </p>
                
                <div className="flex flex-wrap items-center gap-2.5 text-[9px] font-bold text-slate-400">
                  <span className="capitalize">{task.project?.name || 'Workspace Project'}</span>
                  <span className="h-1 w-1 rounded-full bg-slate-200 dark:bg-slate-800" />
                  
                  <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-500 font-bold' : ''}`}>
                    {isOverdue && <AlertCircle className="h-3 w-3 animate-ping" />}
                    <span>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}</span>
                  </div>

                  {task.assignedTo && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-slate-200 dark:bg-slate-800" />
                      <span className="text-slate-500">Assigned: {task.assignedTo.name}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Badges and Actions buttons */}
            <div className="flex items-center gap-3.5 justify-end shrink-0 select-none">
              
              {/* Priority */}
              <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase ${getPriorityBadge(task.priority)}`}>
                {task.priority}
              </span>

              {/* Status */}
              <span className={`rounded-full px-2.5 py-0.5 text-[9px] font-bold border capitalize ${getStatusBadge(task.status)}`}>
                {task.status}
              </span>

              {/* Direct Actions */}
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(task);
                  }}
                  className="rounded p-1 hover:bg-slate-100 hover:text-slate-650 dark:hover:bg-slate-850 text-slate-400"
                >
                  <Edit className="h-3.5 w-3.5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(task._id);
                  }}
                  className="rounded p-1 hover:bg-red-50 hover:text-red-650 dark:hover:bg-red-950/20 text-slate-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

            </div>

          </motion.div>
        );
      })}
    </div>
  );
};

export default TaskList;
