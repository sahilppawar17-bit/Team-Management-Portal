import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  Calendar,
  Users,
  CheckSquare,
  Archive,
  RotateCcw,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project, onArchive, onRestore, onDelete }) => {
  const { user } = useSelector((state) => state.auth);
  
  const isOwner = project.owner && project.owner._id === user?._id;

  // Format date nicely
  const formatDate = (dateStr) => {
    if (!dateStr) return 'No due date';
    return new Date(dateStr).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <motion.div
      layout
      className="rounded-2xl border border-slate-200/50 bg-white p-5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md flex flex-col justify-between h-full group"
    >
      <div>
        {/* Header Name & Status */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <Link
            to={`/projects/${project._id}`}
            className="font-bold text-slate-800 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400 text-sm transition-colors truncate"
          >
            {project.name}
          </Link>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
              project.status === 'archived'
                ? 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                : 'bg-indigo-50 text-indigo-650 dark:bg-indigo-950/40 dark:text-indigo-400'
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Project Description */}
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-4 h-8 leading-relaxed">
          {project.description || 'No description provided.'}
        </p>

        {/* Progress Bar indicator */}
        <div className="space-y-1.5 mb-5">
          <div className="flex items-center justify-between text-[10px] font-bold">
            <span className="text-slate-400">Task Completion</span>
            <span className="text-slate-700 dark:text-slate-350">{project.progress}%</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              style={{ width: `${project.progress}%` }}
              className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
            />
          </div>
        </div>

        {/* Bottom Details Grid */}
        <div className="grid grid-cols-3 gap-2 border-t border-slate-100 dark:border-slate-850 pt-4 text-[10px] font-medium text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-1.5">
            <CheckSquare className="h-3.5 w-3.5 text-slate-400" />
            <span>{project.taskCount} Tasks</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-slate-400" />
            <span>{project.membersCount} Members</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span className="truncate">{formatDate(project.dueDate)}</span>
          </div>
        </div>
      </div>

      {/* Card Actions Panel */}
      <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between">
        <Link
          to={`/projects/${project._id}`}
          className="flex items-center gap-1 text-[10px] font-bold text-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          View Workspace
          <ExternalLink className="h-3 w-3" />
        </Link>

        {isOwner && (
          <div className="flex items-center gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
            {project.status === 'active' ? (
              <button
                onClick={() => onArchive(project._id)}
                className="rounded p-1 text-slate-400 hover:bg-slate-50 hover:text-slate-600 dark:hover:bg-slate-800"
                title="Archive project"
              >
                <Archive className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                onClick={() => onRestore(project._id)}
                className="rounded p-1 text-slate-405 hover:bg-slate-50 hover:text-slate-650 dark:hover:bg-slate-800"
                title="Restore project"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              onClick={() => onDelete(project._id)}
              className="rounded p-1 text-red-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/20"
              title="Delete project"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

    </motion.div>
  );
};

export default ProjectCard;
