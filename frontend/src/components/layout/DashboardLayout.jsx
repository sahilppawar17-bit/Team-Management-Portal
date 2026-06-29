import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '../common/Sidebar';
import Navbar from '../common/Navbar';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Keyboard Navigation Shortcuts listener (G + D, G + P, etc.)
  useEffect(() => {
    let lastKey = '';
    let lastTime = 0;

    const handleKeyDown = (e) => {
      // Skip shortcuts when user is actively filling forms
      const activeEl = document.activeElement;
      if (activeEl) {
        const tag = activeEl.tagName.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || activeEl.isContentEditable) {
          return;
        }
      }

      const key = e.key.toLowerCase();
      const now = Date.now();

      if (lastKey === 'g' && now - lastTime < 1000) {
        // Clear state before redirect
        lastKey = ''; 
        if (key === 'd') {
          navigate('/');
          toast.success('Switched to Dashboard', { id: 'nav-toast' });
        } else if (key === 'p') {
          navigate('/projects');
          toast.success('Switched to Projects', { id: 'nav-toast' });
        } else if (key === 't') {
          navigate('/tasks');
          toast.success('Switched to Tasks', { id: 'nav-toast' });
        } else if (key === 'u') {
          navigate('/profile');
          toast.success('Switched to Profile', { id: 'nav-toast' });
        } else if (key === 's') {
          navigate('/settings');
          toast.success('Switched to Settings', { id: 'nav-toast' });
        }
      } else if (key === 'g') {
        lastKey = 'g';
        lastTime = now;
      } else {
        lastKey = '';
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      
      {/* Navigation Sidebar */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Panel Content container */}
      <div className="flex flex-1 flex-col overflow-hidden">
        
        {/* Top Navbar */}
        <Navbar toggleSidebar={toggleSidebar} />

        {/* Content Outlet Frame */}
        <main className="flex-1 overflow-y-auto px-6 py-6 scroll-smooth bg-slate-50/50 dark:bg-slate-950/20">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-7xl h-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>

      </div>
    </div>
  );
};

export default DashboardLayout;
