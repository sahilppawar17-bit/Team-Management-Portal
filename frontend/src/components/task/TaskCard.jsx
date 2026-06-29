import React from 'react';
import { Calendar, AlertCircle, MessageSquare, Paperclip, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskCard = ({ task, onEdit, onDelete, onClick }) => {
  
  // Format Date Nicely
  const formatDate = (dateStr) => {
    if (!dateStr) return 'No due date';
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  // Determine if overdue
  const isOverdue =
    task.dueDate &&
    new Date(task.dueDate) < new Date() &&
    task.status !== 'completed';

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-50 text-red-700 border-red-200/60 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/40';
      case 'high':
        return 'bg-amber-50 text-amber-700 border-amber-200/60 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/40';
      case 'medium':
        return 'bg-blue-50 text-blue-700 border-blue-200/60 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/40';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200/60 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-800';
    }
  };

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task._id);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <motion.div
      draggable
      onDragStart={handleDragStart}
      onClick={() => onClick(task._id)}
      layout
      whileHover={{ y: -2 }}
      className="group rounded-xl border border-slate-200/60 bg-white p-4 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/75 backdrop-blur-md cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow relative overflow-hidden"
    >
      {/* Visual strip indicators */}
      <div className={`absolute top-0 left-0 bottom-0 w-1 ${
        task.priority === 'urgent' ? 'bg-red-500' :
        task.priority === 'high' ? 'bg-amber-500' :
        task.priority === 'medium' ? 'bg-blue-500' :
        'bg-slate-400'
      }`} />

      <div className="pl-1.5 space-y-3">
        {/* Header Title & Priority badge */}
        <div className="flex items-start justify-between gap-3">
          <span className="font-bold text-xs text-slate-800 dark:text-slate-100 group-hover:text-indigo-650 dark:group-hover:text-indigo-400 leading-snug transition-colors line-clamp-2">
            {task.title}
          </span>
          <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold border capitalize shrink-0 ${getPriorityStyle(task.priority)}`}>
            {task.priority}
          </span>
        </div>

        {/* Task Description snippet */}
        {task.description && (
          <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed">
            {task.description}
          </p>
        )}

        {/* Middle due date and tags */}
        <div className="flex items-center justify-between text-[9px] font-semibold">
          <div className={`flex items-center gap-1 ${isOverdue ? 'text-red-555 font-bold' : 'text-slate-400'}`}>
            {isOverdue ? <AlertCircle className="h-3 w-3 text-red-500 animate-pulse" /> : <Calendar className="h-3 w-3" />}
            <span>{formatDate(task.dueDate)}</span>
          </div>

          <div className="flex items-center gap-2.5 text-slate-400">
            {task.attachments && task.attachments.length > 0 && (
              <span className="flex items-center gap-0.5">
                <Paperclip className="h-3 w-3" />
                {task.attachments.length}
              </span>
            )}
          </div>
        </div>

        {/* Footer Assignee and Action shortcuts */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-850">
          
          {/* Assignee Avatar details */}
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center font-bold text-[9px] text-indigo-500 overflow-hidden border border-slate-205 dark:border-slate-800">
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
                '?'
              )}
            </div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate max-w-[80px]">
              {task.assignedTo?.name || 'Unassigned'}
            </span>
          </div>

          {/* Direct actions */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(task);
              }}
              className="rounded p-1 hover:bg-slate-50 hover:text-slate-650 dark:hover:bg-slate-800 text-slate-400"
              title="Edit Task"
            >
              <Edit className="h-3 w-3" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(task._id);
              }}
              className="rounded p-1 hover:bg-red-50 hover:text-red-650 dark:hover:bg-red-950/20 text-slate-400"
              title="Delete Task"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>

        </div>

      </div>
    </motion.div>
  );
};

export default TaskCard;
