import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 text-slate-100 p-6 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] rounded-full bg-indigo-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[30%] h-[30%] rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      <div className="text-center relative z-10 max-w-md">
        
        {/* Animated 404 Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-9xl font-black tracking-widest bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent select-none filter drop-shadow-md"
        >
          404
        </motion.h1>
        
        <h2 className="text-2xl font-bold mt-4 mb-2">Lost in Antigravity?</h2>
        <p className="text-slate-400 text-sm mb-8 leading-relaxed">
          The task board, project file, or setting page you are searching for does not exist or has been archived by the administrator.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-750 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all w-full sm:w-auto"
          >
            <Home className="h-4 w-4" />
            Back to Dashboard
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900 hover:border-slate-700 px-5 py-3 text-xs font-semibold text-slate-300 transition-all w-full sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous Page
          </button>
        </div>

      </div>
    </div>
  );
};

export default NotFound;
