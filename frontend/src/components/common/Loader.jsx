import React from 'react';

// Spinning SVG Circle Loader
export const Spinner = ({ className = 'h-6 w-6 text-indigo-600' }) => {
  return (
    <svg
      className={`animate-spin ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
};

// Card Loading Skeleton
export const CardSkeleton = () => {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm animate-pulse space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-5 w-1/3 rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-12 rounded-full bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="space-y-2">
        <div className="h-3.5 w-full rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="h-3.5 w-5/6 rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="flex items-center gap-2 pt-2">
        <div className="h-8 w-8 rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-4 w-20 rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>
    </div>
  );
};

// Table Rows Loading Skeleton
export const TableSkeleton = () => {
  return (
    <div className="w-full space-y-3 py-4 animate-pulse">
      {[1, 2, 3, 4].map((n) => (
        <div key={n} className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
          <div className="flex items-center gap-3 w-1/3">
            <div className="h-8 w-8 rounded bg-slate-200 dark:bg-slate-800" />
            <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="h-4 w-1/4 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-16 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-4 w-10 rounded bg-slate-200 dark:bg-slate-800" />
        </div>
      ))}
    </div>
  );
};

// Full-Page Spinner Overlay
export const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/20 dark:bg-slate-950/40 backdrop-blur-md">
      <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-xl max-w-xs">
        <Spinner className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Loading resources...</span>
      </div>
    </div>
  );
};

export default {
  Spinner,
  CardSkeleton,
  TableSkeleton,
  FullPageLoader,
};
