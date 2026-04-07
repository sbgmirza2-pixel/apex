import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/');
    } catch (error) {
      alert('Login failed. Ensure you registered an admin or check credentials.');
    }
  };

  const handleRegister = async () => {
    try {
      const { data } = await api.post('/auth/register', { email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/');
    } catch (error) {
      alert('Registration failed. Admin might already exist.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-apexDark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-apexRed rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-apexOrange rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>
      
      <div className="card w-full max-w-md z-10 p-8 relative">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold tracking-wider mb-2">
            <span className="text-apexOrange">APEX</span> <span className="text-white">ACADEMY</span>
          </h1>
          <p className="text-gray-400 text-sm tracking-widest uppercase">Management System</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
            <input 
              type="email" 
              className="input-field" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@apex.edu"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
            <input 
              type="password" 
              className="input-field" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          <div className="flex gap-4 pt-4">
            <button type="submit" className="btn-primary flex-1 py-3 text-lg">Login</button>
          </div>
        </form>
        <div className="mt-6 text-center">
          <button onClick={handleRegister} className="text-sm text-gray-500 hover:text-apexOrange transition-colors">
            First time? Register Admin
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
