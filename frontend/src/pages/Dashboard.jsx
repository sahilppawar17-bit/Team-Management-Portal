import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProfileStats, fetchNotifications } from '../services/authService';
import { getTasks } from '../services/taskService';
import StatsCards from '../components/dashboard/StatsCards';
import DashboardCharts from '../components/dashboard/DashboardCharts';
import RecentActivity from '../components/dashboard/RecentActivity';
import { CardSkeleton } from '../components/common/Loader';
import { LayoutGrid, CalendarRange } from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user, notifications } = useSelector((state) => state.auth);
  
  const [profileStats, setProfileStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [taskChartData, setTaskChartData] = useState([]);
  const [priorityChartData, setPriorityChartData] = useState([]);

  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        // Load user stats
        const stats = await fetchProfileStats();
        setProfileStats(stats);

        // Load tasks to calculate chart breakdowns
        const tasksData = await dispatch(getTasks({ limit: 100 }));
        
        if (tasksData && tasksData.tasks) {
          // Calculate status allocations
          const statuses = { todo: 0, 'in-progress': 0, completed: 0, cancelled: 0 };
          const priorities = { low: 0, medium: 0, high: 0, urgent: 0 };

          tasksData.tasks.forEach((task) => {
            if (statuses[task.status] !== undefined) statuses[task.status]++;
            if (priorities[task.priority] !== undefined) priorities[task.priority]++;
          });

          setTaskChartData([
            { name: 'Todo', value: statuses.todo },
            { name: 'In-Progress', value: statuses['in-progress'] },
            { name: 'Completed', value: statuses.completed },
            { name: 'Cancelled', value: statuses.cancelled },
          ]);

          setPriorityChartData([
            { name: 'Low', count: priorities.low },
            { name: 'Medium', count: priorities.medium },
            { name: 'High', count: priorities.high },
            { name: 'Urgent', count: priorities.urgent },
          ]);
        }

        // Fetch notifications for feed activity
        await dispatch(fetchNotifications());
      } catch (error) {
        console.error('Error loading dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadDashboardData();
    }
  }, [user, dispatch]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-48 rounded bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((n) => (
            <CardSkeleton key={n} />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        </div>
      </div>
    );
  }

  // Greeting based on time of day
  const getGreeting = () => {
    const hr = new Date().getHours();
    if (hr < 12) return 'Good Morning';
    if (hr < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="space-y-8 pb-10">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2.5">
            <LayoutGrid className="h-6 w-6 text-indigo-500" />
            {getGreeting()}, {user?.name}
          </h1>
          <p className="text-slate-400 text-xs mt-1">
            Here's a summary of your workspace projects and assigned tasks.
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold dark:bg-slate-900 dark:border-slate-800 text-slate-500 dark:text-slate-400">
          <CalendarRange className="h-4 w-4 text-indigo-500" />
          <span>{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}</span>
        </div>
      </div>

      {/* KPI Stats cards */}
      <StatsCards stats={profileStats} />

      {/* Charts and Feed Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <DashboardCharts
            taskStatusData={taskChartData}
            taskPriorityData={priorityChartData}
          />
        </div>
        <div className="xl:col-span-1">
          <RecentActivity notifications={notifications} />
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
