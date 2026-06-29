import React, { useState } from 'react';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskBoard = ({ tasks, onStatusChange, onAddTask, onEdit, onDelete, onViewDetails }) => {
  const [dragOverCol, setDragOverCol] = useState(null);

  const columns = [
    { id: 'todo', title: 'To Do', color: 'bg-indigo-500/10 text-indigo-550 border-indigo-250/20' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-amber-500/10 text-amber-550 border-amber-250/20' },
    { id: 'completed', title: 'Completed', color: 'bg-emerald-500/10 text-emerald-550 border-emerald-250/20' },
    { id: 'cancelled', title: 'Cancelled', color: 'bg-red-500/10 text-red-550 border-red-250/20' },
  ];

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    setDragOverCol(colId);
  };

  const handleDragLeave = () => {
    setDragOverCol(null);
  };

  const handleDrop = (e, targetStatus) => {
    e.preventDefault();
    setDragOverCol(null);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onStatusChange(taskId, targetStatus);
    }
  };

  return (
    <div className="flex gap-5 overflow-x-auto pb-4 pt-1 items-start min-h-[500px]">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.id);
        const isOver = dragOverCol === col.id;

        return (
          <div
            key={col.id}
            onDragOver={(e) => handleDragOver(e, col.id)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, col.id)}
            className={`flex-1 min-w-[270px] max-w-[340px] rounded-2xl p-4 transition-all border ${
              isOver
                ? 'bg-slate-100/80 border-indigo-500 dark:bg-slate-900/60 dark:border-indigo-550'
                : 'bg-slate-50/50 border-slate-200/40 dark:bg-slate-950/20 dark:border-slate-850/50'
            }`}
          >
            {/* Column Header */}
            <div className="flex items-center justify-between mb-4.5 pb-2.5 border-b border-slate-200/50 dark:border-slate-850/40">
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${col.color}`}>
                  {col.title}
                </span>
                <span className="text-[10px] font-extrabold text-slate-400 bg-slate-100 dark:bg-slate-900 px-2 py-0.5 rounded-full">
                  {colTasks.length}
                </span>
              </div>
              <button
                onClick={() => onAddTask(col.id)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-650 dark:hover:bg-slate-900"
                title="Add Task"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            {/* Task list container */}
            <div className="space-y-3.5 max-h-[580px] overflow-y-auto pr-1">
              {colTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center text-[10px] text-slate-400 select-none">
                  Drop tasks here
                </div>
              ) : (
                colTasks.map((task) => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onClick={onViewDetails}
                  />
                ))
              )}
            </div>

          </div>
        );
      })}
    </div>
  );
};

export default TaskBoard;
