import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, AlertTriangle } from 'lucide-react';

const TaskCalendar = ({ tasks, onViewDetails }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Days in month calculation
  const getDaysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const getFirstDayOfMonth = (y, m) => new Date(y, m, 1).getDay();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDayIndex = getFirstDayOfMonth(year, month);

  // Generate calendar cells (pad prior month and trailing days to complete full weeks)
  const calendarCells = [];
  
  // Padding cells
  for (let i = 0; i < firstDayIndex; i++) {
    calendarCells.push(null);
  }

  // Active month days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarCells.push(new Date(year, month, i));
  }

  // Padding cells at end to complete full grid row
  while (calendarCells.length % 7 !== 0) {
    calendarCells.push(null);
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-500 text-white';
      case 'high':
        return 'bg-amber-500 text-white';
      case 'medium':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-slate-400 text-white';
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/50 bg-white p-5 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
      
      {/* Calendar Controls */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-850 mb-5 select-none">
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
          {monthNames[month]} {year}
        </h3>
        
        <div className="flex items-center gap-1.5">
          <button
            onClick={handlePrevMonth}
            className="rounded-lg p-1.5 border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-950/40 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="rounded-lg border border-slate-200 dark:border-slate-800 px-3 py-1.5 text-[10px] font-bold text-slate-650 hover:bg-slate-50 dark:hover:bg-slate-950/40 transition-colors"
          >
            Today
          </button>
          <button
            onClick={handleNextMonth}
            className="rounded-lg p-1.5 border border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-950/40 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-2.5">
        {daysOfWeek.map((day) => (
          <div key={day} className="py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1.5">
        {calendarCells.map((cellDate, index) => {
          if (!cellDate) {
            return (
              <div
                key={`empty-${index}`}
                className="min-h-[75px] md:min-h-[100px] rounded-xl bg-slate-50/20 dark:bg-slate-950/5 border border-slate-100/30 dark:border-slate-900/10"
              />
            );
          }

          const cellDateString = cellDate.toISOString().split('T')[0];
          
          // Filter tasks due on this date
          const cellTasks = tasks.filter((t) => {
            if (!t.dueDate) return false;
            return new Date(t.dueDate).toISOString().split('T')[0] === cellDateString;
          });

          const isToday =
            new Date().toISOString().split('T')[0] === cellDateString;

          return (
            <div
              key={cellDateString}
              className={`min-h-[75px] md:min-h-[100px] rounded-xl p-1.5 border flex flex-col justify-between transition-colors ${
                isToday
                  ? 'border-indigo-500 bg-indigo-500/5 dark:bg-indigo-950/10'
                  : 'border-slate-200/50 bg-white dark:border-slate-850 dark:bg-slate-900/40'
              }`}
            >
              {/* Day Number */}
              <span className={`text-[10px] font-extrabold px-1 rounded-md self-start ${
                isToday ? 'bg-indigo-600 text-white' : 'text-slate-500 dark:text-slate-400'
              }`}>
                {cellDate.getDate()}
              </span>

              {/* Tasks due on this day */}
              <div className="space-y-1.5 mt-2 overflow-y-auto max-h-[50px] md:max-h-[70px] scroll-smooth pr-0.5">
                {cellTasks.map((t) => (
                  <div
                    key={t._id}
                    onClick={() => onViewDetails(t._id)}
                    className={`text-[8px] md:text-[9px] font-bold rounded px-1.5 py-0.5 truncate cursor-pointer hover:opacity-85 shadow-sm transition-opacity ${getPriorityColor(t.priority)}`}
                    title={`${t.title} - Click to edit`}
                  >
                    {t.title}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default TaskCalendar;
