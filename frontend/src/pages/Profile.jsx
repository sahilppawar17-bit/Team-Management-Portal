import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { updateProfile, changePassword, fetchProfileStats } from '../services/authService';
import {
  User,
  Mail,
  Lock,
  Camera,
  FolderKanban,
  CheckCircle2,
  Clock,
  Loader2,
  Sliders
} from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

// Zod schemas
const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name cannot exceed 50 characters'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
});

const passwordSchema = z.object({
  oldPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your new password'),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  
  const [stats, setStats] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [passLoading, setPassLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');

  // Fetch statistics
  useEffect(() => {
    fetchProfileStats()
      .then((data) => setStats(data))
      .catch((err) => console.error('Stats error:', err));
  }, []);

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: profileErrors },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
    },
  });

  const {
    register: registerPass,
    handleSubmit: handleSubmitPass,
    reset: resetPass,
    formState: { errors: passErrors },
  } = useForm({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const onUpdateProfile = async (data) => {
    try {
      setProfileLoading(true);
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('email', data.email);
      if (avatarFile) {
        formData.append('avatar', avatarFile);
      }

      await dispatch(updateProfile(formData));
      toast.success('Profile updated successfully.');
    } catch (err) {
      toast.error(err || 'Failed to update profile details.');
    } finally {
      setProfileLoading(false);
    }
  };

  const onUpdatePassword = async (data) => {
    try {
      setPassLoading(true);
      await dispatch(
        changePassword({
          oldPassword: data.oldPassword,
          newPassword: data.newPassword,
        })
      );
      toast.success('Password changed successfully.');
      resetPass();
    } catch (err) {
      toast.error(err || 'Failed to change password.');
    } finally {
      setPassLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Title Header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
          Profile Settings
        </h1>
        <p className="text-slate-400 text-xs mt-1">
          Manage your personal details, profile image, and passwords.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Column: Avatar & Mini statistics */}
        <div className="space-y-6 lg:col-span-1">
          
          {/* Avatar Panel */}
          <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md text-center flex flex-col items-center">
            
            <div className="relative group mb-4">
              <div className="h-28 w-28 rounded-full bg-indigo-55/80 dark:bg-indigo-950/40 border-2 border-indigo-500/20 flex items-center justify-center font-bold text-4xl text-indigo-600 overflow-hidden relative shadow-md">
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Preview" className="h-full w-full object-cover" />
                ) : user?.avatar ? (
                  <img
                    src={user.avatar.startsWith('http') ? user.avatar : `http://localhost:5000${user.avatar}`}
                    alt={user.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`;
                    }}
                  />
                ) : (
                  user?.name?.charAt(0).toUpperCase()
                )}
              </div>
              
              <label className="absolute bottom-1 right-1 rounded-full p-2 bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer shadow-md select-none">
                <Camera className="h-4 w-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </label>
            </div>

            <h3 className="font-bold text-slate-850 dark:text-slate-100 text-sm">{user?.name}</h3>
            <p className="text-[10px] text-slate-400 mt-0.5">{user?.email}</p>
            <span className="mt-3.5 rounded-full px-3.5 py-0.5 text-[9px] font-bold bg-indigo-50 text-indigo-650 dark:bg-indigo-950/50 dark:text-indigo-400 capitalize">
              {user?.role} Account
            </span>

          </div>

          {/* Quick Statistics details */}
          <div className="rounded-2xl border border-slate-205/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 select-none">Profile Statistics</h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs leading-none">
                <div className="flex items-center gap-2">
                  <FolderKanban className="h-4 w-4 text-blue-500" />
                  <span className="text-slate-500 font-semibold">Associated Projects</span>
                </div>
                <span className="font-black text-slate-800 dark:text-slate-100">{stats?.projectsCount || 0}</span>
              </div>
              <div className="flex items-center justify-between text-xs leading-none">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  <span className="text-slate-500 font-semibold">Tasks Completed</span>
                </div>
                <span className="font-black text-slate-805 dark:text-slate-100">{stats?.completedTasks || 0}</span>
              </div>
              <div className="flex items-center justify-between text-xs leading-none">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-500" />
                  <span className="text-slate-500 font-semibold">Tasks Pending</span>
                </div>
                <span className="font-black text-slate-800 dark:text-slate-100">{stats?.pendingTasks || 0}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Update details Forms */}
        <div className="space-y-6 lg:col-span-2">
          
          {/* Edit Profile details */}
          <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4 flex items-center gap-2">
              <Sliders className="h-4.5 w-4.5 text-indigo-500" />
              Modify Personal Information
            </h3>

            <form onSubmit={handleSubmitProfile(onUpdateProfile)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Full Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      {...registerProfile('name')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2.5 pl-10 pr-4 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 text-slate-800 dark:text-slate-200"
                    />
                    <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  </div>
                  {profileErrors.name && (
                    <p className="text-[10px] text-red-400">{profileErrors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email Address</label>
                  <div className="relative">
                    <input
                      type="email"
                      {...registerProfile('email')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2.5 pl-10 pr-4 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 text-slate-800 dark:text-slate-200"
                    />
                    <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  </div>
                  {profileErrors.email && (
                    <p className="text-[10px] text-red-400">{profileErrors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={profileLoading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-xs px-5 py-2.5 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
                >
                  {profileLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>

          {/* Change password details */}
          <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/80 dark:bg-slate-900/60 backdrop-blur-md">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-3 mb-4 flex items-center gap-2">
              <Lock className="h-4.5 w-4.5 text-indigo-500" />
              Update Account Password
            </h3>

            <form onSubmit={handleSubmitPass(onUpdatePassword)} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Current Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="••••••••"
                    {...registerPass('oldPassword')}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2.5 pl-10 pr-4 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 text-slate-800 dark:text-slate-200"
                  />
                  <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                </div>
                {passErrors.oldPassword && (
                  <p className="text-[10px] text-red-400">{passErrors.oldPassword.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* New Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">New Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••"
                      {...registerPass('newPassword')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2.5 pl-10 pr-4 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 text-slate-800 dark:text-slate-200"
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  </div>
                  {passErrors.newPassword && (
                    <p className="text-[10px] text-red-400">{passErrors.newPassword.message}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Confirm New Password</label>
                  <div className="relative">
                    <input
                      type="password"
                      placeholder="••••••••"
                      {...registerPass('confirmPassword')}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950 py-2.5 pl-10 pr-4 text-xs outline-none focus:bg-white dark:focus:bg-slate-950 focus:border-indigo-550 text-slate-800 dark:text-slate-200"
                    />
                    <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                  </div>
                  {passErrors.confirmPassword && (
                    <p className="text-[10px] text-red-400">{passErrors.confirmPassword.message}</p>
                  )}
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={passLoading}
                  className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-xs px-5 py-2.5 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
                >
                  {passLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                  Change Password
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Profile;
