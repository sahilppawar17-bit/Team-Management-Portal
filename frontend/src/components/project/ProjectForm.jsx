import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { fetchAllUsers } from '../../services/authService';
import { useDispatch } from 'react-redux';
import { X, Check, Search, Calendar, Folder } from 'lucide-react';
import toast from 'react-hot-toast';

// Zod Project Form validation
const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required').max(100, 'Name cannot exceed 100 characters'),
  description: z.string().max(1000, 'Description cannot exceed 1000 characters').optional().or(z.literal('')),
  dueDate: z.string().min(1, 'Due date is required'),
});

const ProjectForm = ({ initialValues, onSubmit, onClose }) => {
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState(
    initialValues?.members?.map((m) => m._id || m) || []
  );
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch all users for membership assignments
  useEffect(() => {
    dispatch(fetchAllUsers())
      .then((data) => {
        setUsers(data);
      })
      .catch(() => {
        toast.error('Failed to load workspace members directory.');
      });
  }, [dispatch]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: initialValues?.name || '',
      description: initialValues?.description || '',
      dueDate: initialValues?.dueDate ? new Date(initialValues.dueDate).toISOString().split('T')[0] : '',
    },
  });

  const toggleMember = (userId) => {
    if (selectedMembers.includes(userId)) {
      setSelectedMembers(selectedMembers.filter((id) => id !== userId));
    } else {
      setSelectedMembers([...selectedMembers, userId]);
    }
  };

  const handleFormSubmit = (data) => {
    const payload = {
      ...data,
      members: selectedMembers,
    };
    onSubmit(payload);
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
          {initialValues ? 'Update Workspace Project' : 'Create New Project'}
        </h3>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Inputs Form */}
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
        
        {/* Project Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Project Name</label>
          <div className="relative">
            <input
              type="text"
              placeholder="e.g. Antigravity Migration"
              {...register('name')}
              className={`w-full rounded-xl border bg-slate-50 dark:bg-slate-900 py-2.5 pl-10 pr-4 text-xs outline-none transition-all focus:bg-white dark:focus:bg-slate-950 ${
                errors.name
                  ? 'border-red-500/80 focus:border-red-500'
                  : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
              }`}
            />
            <Folder className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          </div>
          {errors.name && (
            <p className="text-[10px] font-medium text-red-400">{errors.name.message}</p>
          )}
        </div>

        {/* Project Description */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Description</label>
          <textarea
            placeholder="Outline goals, repository configurations, and release milestones..."
            rows={3}
            {...register('description')}
            className={`w-full rounded-xl border bg-slate-50 dark:bg-slate-900 py-2 px-3 text-xs outline-none transition-all focus:bg-white dark:focus:bg-slate-950 ${
              errors.description
                ? 'border-red-500/80 focus:border-red-500'
                : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
            }`}
          />
          {errors.description && (
            <p className="text-[10px] font-medium text-red-400">{errors.description.message}</p>
          )}
        </div>

        {/* Due Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Due Date</label>
          <div className="relative">
            <input
              type="date"
              {...register('dueDate')}
              className={`w-full rounded-xl border bg-slate-50 dark:bg-slate-900 py-2.5 pl-10 pr-4 text-xs outline-none transition-all focus:bg-white dark:focus:bg-slate-950 ${
                errors.dueDate
                  ? 'border-red-500/80 focus:border-red-500'
                  : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500'
              }`}
            />
            <Calendar className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
          </div>
          {errors.dueDate && (
            <p className="text-[10px] font-medium text-red-400">{errors.dueDate.message}</p>
          )}
        </div>

        {/* Members Management Multi-Select list */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">Assign Team Members</label>
          
          <div className="relative mb-2">
            <input
              type="text"
              placeholder="Search team members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900 py-2 pl-9 pr-4 text-[11px] outline-none transition-all focus:bg-white dark:focus:bg-slate-950"
            />
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          </div>

          <div className="max-h-40 overflow-y-auto border border-slate-100 dark:border-slate-850 rounded-xl divide-y divide-slate-50 dark:divide-slate-850 bg-slate-50/30 dark:bg-slate-950/20">
            {filteredUsers.length === 0 ? (
              <p className="py-4 text-center text-[10px] text-slate-400">No users matching search queries.</p>
            ) : (
              filteredUsers.map((u) => {
                const isSelected = selectedMembers.includes(u._id);
                return (
                  <div
                    key={u._id}
                    onClick={() => toggleMember(u._id)}
                    className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className="h-6.5 w-6.5 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center font-bold text-[10px] text-indigo-500 overflow-hidden">
                        {u.avatar ? (
                          <img
                            src={u.avatar.startsWith('http') ? u.avatar : `http://localhost:5000${u.avatar}`}
                            alt={u.name}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(u.name)}&background=6366f1&color=fff`;
                            }}
                          />
                        ) : (
                          u.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div className="leading-tight">
                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-350">{u.name}</p>
                        <p className="text-[9px] text-slate-400">{u.email}</p>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="h-4.5 w-4.5 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                        <Check className="h-3 w-3 stroke-[3]" />
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-205 dark:border-slate-800 px-4.5 py-2.5 text-xs font-semibold text-slate-500 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900 transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs px-4.5 py-2.5 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
          >
            {initialValues ? 'Save Modifications' : 'Create Project'}
          </button>
        </div>

      </form>

    </div>
  );
};

export default ProjectForm;
