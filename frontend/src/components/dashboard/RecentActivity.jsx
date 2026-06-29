import React from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquare,
  PlusCircle,
  CheckCircle2,
  UserPlus,
  Compass
} from 'lucide-react';

const RecentActivity = ({ notifications }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'comment_added':
        return { icon: MessageSquare, color: 'bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400' };
      case 'project_added':
        return { icon: PlusCircle, color: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400' };
      case 'task_completed':
        return { icon: CheckCircle2, color: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400' };
      case 'task_assigned':
        return { icon: UserPlus, color: 'bg-purple-100 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400' };
      default:
        return { icon: Compass, color: 'bg-slate-100 text-slate-600 dark:bg-slate-900/60 dark:text-slate-400' };
    }
  };

  const getTargetLink = (item) => {
    if (item.task) return `/projects/${item.project || 'global'}?task=${item.task}`;
    if (item.project) return `/projects/${item.project}`;
    return '/';
  };

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md h-full flex flex-col justify-between">
      <div>
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-4">
          Recent Activities
        </h3>

        <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1">
          {notifications.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400">
              No recent notifications logged.
            </div>
          ) : (
            notifications.slice(0, 7).map((item) => {
              const { icon: Icon, color } = getIcon(item.type);
              
              return (
                <div key={item._id} className="flex gap-3 text-xs leading-relaxed group">
                  <div className={`rounded-xl p-2.5 h-9 w-9 shrink-0 flex items-center justify-center ${color}`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  
                  <div className="flex-1 min-w-0 border-b border-slate-100 dark:border-slate-850 pb-3 group-last:border-none">
                    <p className="text-slate-700 dark:text-slate-300 font-medium">
                      {item.message}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-slate-400">
                        {new Date(item.createdAt).toLocaleDateString()} at{' '}
                        {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {(item.project || item.task) && (
                        <>
                          <span className="h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-700" />
                          <Link
                            to={getTargetLink(item)}
                            className="text-[10px] font-semibold text-indigo-500 hover:underline"
                          >
                            View details
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      
      <div className="pt-4 border-t border-slate-100 dark:border-slate-805">
        <Link
          to="/profile"
          className="text-xs font-semibold text-indigo-500 hover:underline block text-center"
        >
          View all notifications
        </Link>
      </div>
    </div>
  );
};

export default RecentActivity;
