import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const Breadcrumb = () => {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-200"
      >
        <Home className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Workspace</span>
      </Link>
      
      {pathnames.map((value, index) => {
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const isLast = index === pathnames.length - 1;
        
        // Clean name (e.g., project IDs vs names)
        let displayName = value.charAt(0).toUpperCase() + value.slice(1);
        if (displayName.length > 20) {
          displayName = displayName.substring(0, 18) + '...';
        }

        return (
          <React.Fragment key={to}>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
            {isLast ? (
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {displayName}
              </span>
            ) : (
              <Link
                to={to}
                className="hover:text-slate-800 dark:hover:text-slate-200"
              >
                {displayName}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
