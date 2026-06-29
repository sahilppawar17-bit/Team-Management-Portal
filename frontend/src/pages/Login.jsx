import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import { Mail, Lock, Loader2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

// Zod Login Validation Schema
const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((state) => state.auth);

  const {
    register: formRegister,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data) => {
    try {
      await dispatch(login(data));
      toast.success('Successfully logged in! Welcome back.');
      navigate('/');
    } catch (error) {
      toast.error(error || 'Login failed. Please check credentials.');
    }
  };

  return (
    <div className="w-full space-y-6">
      
      {/* Title Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">
          Welcome Back
        </h2>
        <p className="text-slate-400 text-xs leading-normal">
          Enter credentials to access task boards and workspaces.
        </p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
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
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-slate-300">Password</label>
            <button
              type="button"
              onClick={() => toast('Password reset link simulation sent', { icon: '🔑' })}
              className="text-[10px] font-semibold text-indigo-400 hover:underline"
            >
              Forgot password?
            </button>
          </div>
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
              Sign In Account
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

      </form>

      {/* Navigation Switch */}
      <div className="text-center text-xs text-slate-400">
        New to SmartTask?{' '}
        <Link to="/register" className="font-semibold text-indigo-400 hover:underline">
          Create free account
        </Link>
      </div>

    </div>
  );
};

export default Login;
