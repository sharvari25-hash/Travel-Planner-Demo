import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/useAuth';
import { getDemoLoginHint, listDemoAccounts } from '../lib/demoDataStore';

const schema = yup.object({
  email: yup.string().email('Please enter a valid email').required('Email is required'),
  password: yup.string().required('Password is required'),
}).required();

const Login = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema)
  });
  const navigate = useNavigate();
  const { login, user, isAuthenticated, logout, isAuthLoading } = useAuth();
  const [loginError, setLoginError] = useState(null);
  const demoAccounts = listDemoAccounts();
  const demoHint = getDemoLoginHint();

  const onSubmit = async (data) => {
    setLoginError(null);
    const result = await login(data.email, data.password);
    if (result.success) {
      const loggedInUser = result.user;
      if (loggedInUser?.role === 'ADMIN') {
        navigate('/admin/dashboard');
      } else {
        navigate('/user/dashboard');
      }
      return;
    }

    setLoginError(result.message || 'Invalid email or password');
  };

  const handleLogout = () => {
    logout();
  };

  if (isAuthenticated && user) {
    const dashboardPath = user.role === 'ADMIN' ? '/admin/dashboard' : '/user/dashboard';

    return (
      <div className="page-shell flex items-center justify-center min-h-screen pt-32 pb-12 px-4">
        <div className="glass-card w-full max-w-md p-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Already Logged In</h2>
          <p className="text-sm text-gray-600 text-center mb-6">
            You are signed in as {user.name}.
          </p>
          <div className="flex flex-col gap-3">
            <Link
              to={dashboardPath}
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-full text-center transition-colors"
            >
              Go to Dashboard
            </Link>
            <Link
              to="/"
              className="w-full bg-white/80 hover:bg-white text-slate-700 font-bold py-2 px-4 rounded-full text-center transition-colors border border-white/70"
            >
              Go to Home
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-2 px-4 rounded-full transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell flex items-center justify-center min-h-screen pt-32 pb-12 px-4">
      <div className="glass-card w-full max-w-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
        <div className="mb-4 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs text-blue-800">
          <p className="font-semibold">Demo mode login</p>
          <p className="mt-1">Use any demo email below and password: <span className="font-bold">{demoHint.password}</span></p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              {...register("email")}
              type="email"
              className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input
              {...register("password")}
              type="password"
              className="mt-1 block w-full px-3 py-2 bg-white border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
            {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
          </div>
          {loginError && <p className="text-red-500 text-sm text-center">{loginError}</p>}
          <button
            type="submit"
            disabled={isSubmitting || isAuthLoading}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-full transition-colors"
          >
            {isSubmitting || isAuthLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="mt-5 rounded-lg border border-gray-200 bg-white/70 p-3">
          <p className="text-xs font-semibold text-gray-700 mb-2">Demo Accounts</p>
          <div className="max-h-40 overflow-y-auto space-y-1">
            {demoAccounts.map((account) => (
              <div key={account.id} className="text-[11px] text-gray-600">
                {account.role === 'ADMIN' ? 'Admin' : 'Traveler'}: {account.email}
              </div>
            ))}
          </div>
        </div>
        {!isAuthenticated && (
          <p className="text-center text-sm text-gray-600 mt-4">
            Don't have an account? <Link to="/signup-customer" className="text-primary hover:underline">Sign up</Link>
          </p>
        )}
      </div>
    </div>
  );
};

export default Login;
