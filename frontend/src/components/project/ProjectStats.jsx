import React from 'react';
import {
  Users,
  CheckCircle,
  FolderOpen,
  PieChart as PieIcon,
  CircleDot
} from 'lucide-react';
import { motion } from 'framer-motion';

const ProjectStats = ({ stats, members = [] }) => {
  const statCards = [
    { name: 'Total Tasks', value: stats?.totalTasks || 0, icon: FolderOpen, color: 'text-blue-500' },
    { name: 'Completed Tasks', value: stats?.completedTasks || 0, icon: CheckCircle, color: 'text-emerald-500' },
    { name: 'In Progress Tasks', value: stats?.inProgressTasks || 0, icon: CircleDot, color: 'text-amber-500' },
    { name: 'Pending (Todo) Tasks', value: stats?.todoTasks || 0, icon: PieIcon, color: 'text-indigo-500' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Visual stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-2xl border border-slate-205/50 bg-white p-5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{card.name}</span>
                <Icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <h4 className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-3">{card.value}</h4>
            </motion.div>
          );
        })}
      </div>

      {/* Progress & Team members row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Progress Card */}
        <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md lg:col-span-1 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-1">Completion Progress</h3>
            <p className="text-xs text-slate-400 mb-6">Percentage of tasks fully completed</p>
          </div>
          
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="relative flex items-center justify-center">
              {/* SVG circular progress indicator */}
              <svg className="w-32 h-32 transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-100 dark:text-slate-800"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={2 * Math.PI * 52}
                  strokeDashoffset={2 * Math.PI * 52 * (1 - (stats?.progress || 0) / 100)}
                  className="text-indigo-600 dark:text-indigo-500 rounded-full"
                />
              </svg>
              <span className="absolute text-2xl font-black text-slate-800 dark:text-slate-100">{stats?.progress}%</span>
            </div>
            <p className="text-xs text-slate-400 text-center leading-relaxed">
              Work items are updated in real-time as tasks drift statuses on the Kanban board.
            </p>
          </div>
        </div>

        {/* Team Members list */}
        <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-805/80 dark:bg-slate-900/60 backdrop-blur-md lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-4.5 w-4.5 text-indigo-500" />
            <h3 className="text-sm font-bold text-slate-805 dark:text-slate-100">Project Members Directory</h3>
          </div>
          
          <div className="divide-y divide-slate-100 dark:divide-slate-850 max-h-64 overflow-y-auto pr-1">
            {members.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">No team members assigned.</p>
            ) : (
              members.map((member) => (
                <div key={member._id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="h-8.5 w-8.5 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center font-bold text-xs text-indigo-500 overflow-hidden border border-slate-205 dark:border-slate-800">
                    {member.avatar ? (
                      <img
                        src={member.avatar.startsWith('http') ? member.avatar : `http://localhost:5000${member.avatar}`}
                        alt={member.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=6366f1&color=fff`;
                        }}
                      />
                    ) : (
                      member.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{member.name}</h4>
                    <p className="text-[10px] text-slate-400">{member.email}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default ProjectStats;
