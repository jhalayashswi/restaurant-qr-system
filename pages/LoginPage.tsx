
import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/shared/Button';
import { MOCK_RESTAURANT_NAME } from '../constants';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { UserRole } from '../types';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter email and password');
      return;
    }
    try {
      const user = await login(email, password);
      const from = location.state?.from?.pathname;

      if (user.role === UserRole.ADMIN) {
        navigate('/admin/dashboard');
      } else if (user.role === UserRole.STAFF) {
        navigate('/staff/dashboard');
      } else if (user.role === UserRole.CUSTOMER) {
        navigate(from || '/');
      } else {
        navigate('/');
      }
    } catch (err) {
      // Error is alerted in auth context
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary">{MOCK_RESTAURANT_NAME}</h1>
            <p className="text-textSecondary">Login to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="customer@test.com"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="any password"
            />
          </div>
          <div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </div>
        </form>
         <p className="text-center text-sm text-textSecondary mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="font-medium text-primary hover:underline">
                Sign Up
            </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
