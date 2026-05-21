import React, { useState } from 'react';
import { Play, Eye, EyeOff, Loader2 } from 'lucide-react';
import { authAPI } from '../types/auth';
import type { User } from '../types';

interface AuthProps {
  onLogin: (user: User, token: string) => void;
}

export function Auth({ onLogin }: AuthProps) {

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    cellphone: '',
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { user, token } = isLogin
        ? await authAPI.login(formData.email, formData.password)
        : await authAPI.register(formData.cellphone, formData.email, formData.password);
      onLogin(user, token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };
 

  return (
    <div className="w-[400px] h-[600px] bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6 animate-fade-in">

        {/* Logo */}
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary-500/25">
            <Play size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-primary-500 bg-clip-text text-transparent">
            Yourtube
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-2">
            Share and discover amazing videos
          </p>
        </div>
  

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {isLogin ? (
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
              required
            />
          ) : (
            <>
              <input
                type="text"
                placeholder="Cellphone"
                value={formData.cellphone}
                onChange={(e) => setFormData(prev => ({ ...prev, cellphone: e.target.value }))}
                className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
                required
              />
            </>
          )}

          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
              className="w-full bg-gray-100 dark:bg-gray-700 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-primary-500 font-medium"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center bg-red-50 dark:bg-red-900/20 py-2 px-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary-500 text-white py-3 rounded-xl font-semibold hover:bg-primary-600 hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/25 flex items-center justify-center"
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : (
              isLogin ? 'Sign In' : 'Sign Up'
            )}
          </button>
        </form>

        {/* Switch Login/Register */}
        <div className="text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setFormData({ cellphone: '', email: '', password: '' });
            }}
            className="text-primary-500 hover:text-primary-600 text-sm font-medium"
          >
            {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
          </button>
        </div>

         
      </div>
    </div>
  );
}
