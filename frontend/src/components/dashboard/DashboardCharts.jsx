import React from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from 'recharts';
import { motion } from 'framer-motion';

const DashboardCharts = ({ taskStatusData = [], taskPriorityData = [] }) => {
  // Config Cell Colors
  const statusColors = {
    'todo': '#6366f1',       // Indigo
    'in-progress': '#f59e0b', // Amber
    'completed': '#10b981',   // Emerald
    'cancelled': '#ef4444',   // Red
  };

  const priorityColors = {
    'low': '#94a3b8',      // Slate
    'medium': '#3b82f6',   // Blue
    'high': '#f59e0b',     // Amber
    'urgent': '#ef4444',   // Red
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Task Status Distribution (Pie Chart) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md min-h-[350px] flex flex-col justify-between"
      >
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-1">
            Task Status Chart
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Percentage allocation of tasks by workflow stage
          </p>
        </div>

        <div className="h-64 w-full flex items-center justify-center">
          {taskStatusData.length === 0 || taskStatusData.every(d => d.value === 0) ? (
            <span className="text-xs text-slate-400">No task data available</span>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskStatusData.filter(d => d.value > 0)}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {taskStatusData.filter(d => d.value > 0).map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={statusColors[entry.name.toLowerCase()] || '#6366f1'}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: '#fff',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => (
                    <span className="text-xs text-slate-600 dark:text-slate-400 capitalize">
                      {value}
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>

      {/* Task Priority Distribution (Bar Chart) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md min-h-[350px] flex flex-col justify-between"
      >
        <div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-1">
            Task Priority breakdown
          </h3>
          <p className="text-xs text-slate-400 mb-4">
            Quantity distribution of tasks by critical level
          </p>
        </div>

        <div className="h-64 w-full">
          {taskPriorityData.length === 0 || taskPriorityData.every(d => d.count === 0) ? (
            <div className="h-full flex items-center justify-center">
              <span className="text-xs text-slate-400">No priority data available</span>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={taskPriorityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  formatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(99, 102, 241, 0.05)' }}
                  contentStyle={{
                    background: 'rgba(15, 23, 42, 0.95)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    fontSize: '11px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                  {taskPriorityData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={priorityColors[entry.name.toLowerCase()] || '#3b82f6'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>

    </div>
  );
};

export default DashboardCharts;
