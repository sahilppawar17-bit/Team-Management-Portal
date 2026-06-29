import React from 'react';
import { motion } from 'framer-motion';

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 text-slate-100 overflow-x-hidden relative">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row items-stretch justify-center gap-8 min-h-[600px]">
        {/* Left Side: SaaS Brand and Features showcase */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 hidden lg:flex flex-col justify-between p-12 rounded-3xl glass-panel relative overflow-hidden"
        >
          {/* Overlay grid */}
          <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
          
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-indigo-400 bg-clip-text text-transparent">
                Antigravity
              </span>
            </div>
            
            <h1 className="text-4xl xl:text-5xl font-black leading-tight mb-6">
              Organize projects. <br />
              Collaborate in <span className="text-indigo-400">real-time</span>.
            </h1>
            
            <p className="text-slate-400 text-lg max-w-md leading-relaxed">
              Accelerate your workflow with custom Kanban boards, automatic statistics tracking, visual calendars, and team assignment dashboards.
            </p>
          </div>

          <div className="mt-12">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-950/40 border border-slate-800/50 backdrop-blur-sm max-w-sm">
              <div className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-sm font-medium text-slate-300">
                Production-ready team tools active
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Render actual login/register children forms */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="w-full lg:max-w-md flex flex-col justify-center p-6 md:p-10 rounded-3xl glass-panel relative"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;
