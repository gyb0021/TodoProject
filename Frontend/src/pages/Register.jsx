import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API } from '../http';

const Register = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await API.post('/api/register', userData);
    console.log('Response:', response.data);
    alert('User registered successfully');
    navigate('/login');
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-cyan-400 via-cyan-500 to-cyan-600 flex items-center justify-center px-6 py-8">
      <div className="flex flex-col items-center justify-center w-full max-w-md">
        {/* Logo Section */}
        <div className="mb-8 text-center">
          <div className="bg-white p-4 rounded-full shadow-2xl mx-auto w-20 h-20 flex items-center justify-center mb-4">
            <svg className="h-10 w-10 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">TaskMaster</h2>
          <p className="text-cyan-100">Join our productivity community today!</p>
        </div>

        <div className="w-full bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-cyan-200/30 p-8">
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-8">
            🚀 Create Your Account
          </h1>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="username" className="block mb-2 text-sm font-semibold text-gray-700">
                👤 Username
              </label>
              <input
                type="text"
                name="username"
                onChange={handleChange}
                className="bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 block w-full p-3 transition-all duration-300 hover:border-cyan-300"
                placeholder="Choose a unique username"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block mb-2 text-sm font-semibold text-gray-700">
                📧 Email Address
              </label>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                className="bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 block w-full p-3 transition-all duration-300 hover:border-cyan-300"
                placeholder="Enter your email address"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block mb-2 text-sm font-semibold text-gray-700">
                🔒 Password
              </label>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                className="bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 block w-full p-3 transition-all duration-300 hover:border-cyan-300"
                placeholder="Create a secure password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold rounded-xl text-sm px-6 py-3 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-cyan-300"
            >
              🎉 Create Account
            </button>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-bold text-cyan-500 hover:text-cyan-600 hover:underline transition-colors duration-200"
                >
                  Sign in here! 🔑
                </Link>
              </p>
            </div>
          </form>

          {/* Features Section */}
          <div className="mt-8 pt-6 border-t border-cyan-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">✨ Why Join TaskMaster?</h3>
            <div className="grid grid-cols-1 gap-3">
              <div className="flex items-center space-x-3 text-cyan-700">
                <span className="text-lg">🌊</span>
                <span className="text-sm">Organize tasks in your personal ocean</span>
              </div>
              <div className="flex items-center space-x-3 text-cyan-700">
                <span className="text-lg">📱</span>
                <span className="text-sm">Access from any device, anywhere</span>
              </div>
              <div className="flex items-center space-x-3 text-cyan-700">
                <span className="text-lg">🚀</span>
                <span className="text-sm">Boost your productivity instantly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
