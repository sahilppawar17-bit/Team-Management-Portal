import React, { useState } from 'react';
import {
  Keyboard,
  Bell,
  Lock,
  Globe,
  Sliders,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const Settings = () => {
  // Mock options state toggles
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [commentAlert, setCommentAlert] = useState(true);
  const [mfa, setMfa] = useState(false);

  const handleSaveSettings = () => {
    toast.success('Workspace preferences updated successfully.');
  };

  const shortcutItems = [
    { keys: ['G', 'D'], description: 'Navigate to main Dashboard' },
    { keys: ['G', 'P'], description: 'Navigate to Projects directory' },
    { keys: ['G', 'T'], description: 'Navigate to Tasks listing' },
    { keys: ['G', 'U'], description: 'Navigate to User Profile' },
    { keys: ['G', 'S'], description: 'Navigate to Settings panel' },
  ];

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
          Portal Preferences
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Configure notification scopes, active security parameters, and keyboard options.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Columns Settings Form panels */}
        <div className="space-y-6 lg:col-span-2">
          
          {/* Notification toggles */}
          <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 mb-5 flex items-center gap-2">
              <Bell className="h-4.5 w-4.5 text-indigo-500" />
              Notification Channels
            </h3>
            
            <div className="space-y-4 text-xs font-semibold leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-950/20 rounded-xl transition-all">
                <div>
                  <h4 className="font-bold">Email Updates</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Receive summary reports on due milestones</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailNotif}
                  onChange={(e) => setEmailNotif(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-350 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-950/20 rounded-xl transition-all">
                <div>
                  <h4 className="font-bold">System Push Notifications</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Get real-time browser alerts on task assign events</p>
                </div>
                <input
                  type="checkbox"
                  checked={pushNotif}
                  onChange={(e) => setPushNotif(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-950/20 rounded-xl transition-all">
                <div>
                  <h4 className="font-bold">Discussions Alerts</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Notify when comments are added to assigned tasks</p>
                </div>
                <input
                  type="checkbox"
                  checked={commentAlert}
                  onChange={(e) => setCommentAlert(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Security details panel */}
          <div className="rounded-2xl border border-slate-205/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
            <h3 className="text-sm font-bold text-slate-805 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 mb-5 flex items-center gap-2">
              <Lock className="h-4.5 w-4.5 text-indigo-500" />
              Security Configurations
            </h3>
            
            <div className="space-y-4 text-xs font-semibold leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="flex items-center justify-between p-2 hover:bg-slate-50 dark:hover:bg-slate-950/20 rounded-xl transition-all">
                <div>
                  <h4 className="font-bold">Multi-Factor Authentication (MFA)</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Require code from authenticator app on logins</p>
                </div>
                <input
                  type="checkbox"
                  checked={mfa}
                  onChange={(e) => setMfa(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleSaveSettings}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-750 text-white font-semibold text-xs px-5 py-2.5 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
            >
              <Sliders className="h-4 w-4" />
              Apply preferences
            </button>
          </div>

        </div>

        {/* Right Columns: Shortcut Directory */}
        <div className="space-y-6 lg:col-span-1">
          <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
            
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4 flex items-center gap-2">
              <Keyboard className="h-4.5 w-4.5 text-indigo-505" />
              Keyboard shortcuts
            </h3>

            <p className="text-[10px] text-slate-400 mb-5 leading-normal">
              Press sequence keys consecutively (e.g., G then D) from any page to navigate instantly:
            </p>

            <div className="space-y-3.5">
              {shortcutItems.map((item) => (
                <div key={item.description} className="flex items-start justify-between gap-3 text-[10px] font-semibold">
                  <span className="text-slate-500 dark:text-slate-400 leading-tight">
                    {item.description}
                  </span>
                  
                  <div className="flex items-center gap-1">
                    {item.keys.map((k, idx) => (
                      <React.Fragment key={k}>
                        <kbd className="rounded-md border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-1.5 py-0.5 text-[9px] font-bold text-slate-600 dark:text-slate-400 font-mono shadow-sm">
                          {k}
                        </kbd>
                        {idx < item.keys.length - 1 && <span className="text-slate-300 dark:text-slate-700">+</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};

export default Settings;
