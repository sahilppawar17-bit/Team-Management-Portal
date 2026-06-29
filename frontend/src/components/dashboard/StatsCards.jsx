import React from 'react';
import {
  FolderKanban,
  CheckSquare,
  AlertCircle,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'framer-motion';

const StatsCards = ({ stats }) => {
  const cardData = [
    {
      title: 'Active Projects',
      value: stats?.projectsCount || 0,
      icon: FolderKanban,
      color: 'from-blue-500 to-indigo-500',
      textColor: 'text-blue-500 dark:text-blue-400',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: 'Assigned Tasks',
      value: stats?.totalTasks || 0,
      icon: CheckSquare,
      color: 'from-violet-500 to-purple-500',
      textColor: 'text-violet-500 dark:text-violet-400',
      bgColor: 'bg-violet-500/10',
    },
    {
      title: 'Completed Tasks',
      value: stats?.completedTasks || 0,
      icon: CheckCircle2,
      color: 'from-emerald-500 to-teal-500',
      textColor: 'text-emerald-500 dark:text-emerald-400',
      bgColor: 'bg-emerald-500/10',
    },
    {
      title: 'Pending Tasks',
      value: stats?.pendingTasks || 0,
      icon: Clock,
      color: 'from-amber-500 to-orange-500',
      textColor: 'text-amber-500 dark:text-amber-400',
      bgColor: 'bg-amber-500/10',
    },
    {
      title: 'Overdue Milestones',
      value: stats?.overdueTasks || 0,
      icon: AlertCircle,
      color: 'from-red-500 to-pink-500',
      textColor: 'text-red-500 dark:text-red-400',
      bgColor: 'bg-red-500/10',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {cardData.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.05 }}
            whileHover={{ y: -3 }}
            className="rounded-2xl border border-slate-200/50 bg-white p-5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md relative overflow-hidden flex flex-col justify-between"
          >
            {/* Visual corner glow */}
            <div className={`absolute top-0 right-0 h-16 w-16 bg-gradient-to-br ${card.color} opacity-5 blur-xl rounded-full`} />

            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">
                {card.title}
              </span>
              <div className={`rounded-xl p-2 ${card.bgColor} ${card.textColor}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
            
            <div>
              <h3 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-slate-100">
                {card.value}
              </h3>
              <p className="text-[10px] text-slate-400 mt-1">
                Updated in real-time
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatsCards;
