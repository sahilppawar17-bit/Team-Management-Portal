import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { register as registerAction } from '../services/authService';
import { User, Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

// Zod Register Validation Schema
const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name cannot exceed 50 characters'),
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.auth);

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      // Remove confirmPassword from API payload
      const { confirmPassword, ...payload } = data;
      await dispatch(registerAction(payload));
      toast.success('Account created successfully! Welcome onboard.');
      navigate('/');
    } catch (error) {
      toast.error(error || 'Registration failed. Please check inputs.');
    }
  };

  return (
    <div className="w-full space-y-6">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Create Workspace
        </h2>
        <p className="text-slate-400 text-xs leading-normal">
          Get started for free. Set up projects and team assignments.
        </p>
      </div>

      {/* Register Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        {/* Name Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Full Name</label>
          <div className="relative">
            <input
              type="text"
              placeholder="John Doe"
              {...formRegister('name')}
              className={`w-full rounded-xl border bg-slate-950/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-all ${
                errors.name
                  ? 'border-red-500/80 focus:border-red-500'
                  : 'border-slate-800 focus:border-indigo-500'
              }`}
            />
            <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
          </div>
          {errors.name && (
            <p className="text-[10px] font-medium text-red-400">{errors.name.message}</p>
          )}
        </div>

        {/* Email Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Email Address</label>
          <div className="relative">
            <input
              type="email"
              placeholder="name@example.com"
              {...formRegister('email')}
              className={`w-full rounded-xl border bg-slate-950/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-all ${
                errors.email
                  ? 'border-red-500/80 focus:border-red-500'
                  : 'border-slate-800 focus:border-indigo-500'
              }`}
            />
            <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
          </div>
          {errors.email && (
            <p className="text-[10px] font-medium text-red-400">{errors.email.message}</p>
          )}
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="••••••••"
              {...formRegister('password')}
              className={`w-full rounded-xl border bg-slate-950/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-all ${
                errors.password
                  ? 'border-red-500/80 focus:border-red-500'
                  : 'border-slate-800 focus:border-indigo-500'
              }`}
            />
            <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
          </div>
          {errors.password && (
            <p className="text-[10px] font-medium text-red-400">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-300">Confirm Password</label>
          <div className="relative">
            <input
              type="password"
              placeholder="••••••••"
              {...formRegister('confirmPassword')}
              className={`w-full rounded-xl border bg-slate-950/50 py-2.5 pl-10 pr-4 text-xs text-white outline-none transition-all ${
                errors.confirmPassword
                  ? 'border-red-500/80 focus:border-red-500'
                  : 'border-slate-800 focus:border-indigo-500'
              }`}
            />
            <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
          </div>
          {errors.confirmPassword && (
            <p className="text-[10px] font-medium text-red-400">{errors.confirmPassword.message}</p>
          )}
        </div>

        {/* Submit Action Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              Sign Up Workspace
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

      </form>

      {/* Navigation Switch */}
      <div className="text-center text-xs text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-indigo-400 hover:underline">
          Sign In
        </Link>
      </div>

    </div>
  );
};

export default Register;
