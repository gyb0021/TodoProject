import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API } from '../http'

const Login = () => {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    email: "",
    password: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await API.post("/api/login", userData);
    const token = response.data.token;
    localStorage.setItem("token", token);
    alert("User login to the system");
    navigate("/");
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-cyan-400 via-cyan-500 to-cyan-600 flex items-center justify-center px-6 py-8">
      <div className="flex flex-col items-center justify-center w-full max-w-md">
        {/* Logo Section */}
        <div className="mb-8 text-center">
          <div className="bg-white p-4 rounded-full shadow-2xl mx-auto w-20 h-20 flex items-center justify-center mb-4">
            <svg className="h-10 w-10 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">TaskMaster</h2>
          <p className="text-cyan-100">Welcome back! Please sign in to continue</p>
        </div>

        <div className="w-full bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-cyan-200/30 p-8">
          <h1 className="text-2xl font-bold text-center text-gray-800 mb-8">
            🔐 Sign In to Your Account
          </h1>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-semibold text-gray-700"
              >
                📧 Email Address
              </label>
              <input
                type="email"
                onChange={handleChange}
                name="email"
                id="email"
                className="bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 block w-full p-3 transition-all duration-300 hover:border-cyan-300"
                placeholder="Enter your email address"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block mb-2 text-sm font-semibold text-gray-700"
              >
                🔒 Password
              </label>
              <input
                type="password"
                onChange={handleChange}
                name="password"
                id="password"
                placeholder="Enter your password"
                className="bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-sm rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 block w-full p-3 transition-all duration-300 hover:border-cyan-300"
                required
              />
            </div>
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  aria-describedby="terms"
                  type="checkbox"
                  className="w-5 h-5 border-2 border-cyan-300 rounded-lg bg-cyan-50 focus:ring-cyan-400 focus:ring-2 text-cyan-500"
                  required
                />
              </div>
              <div className="ml-3 text-sm">
                <label
                  htmlFor="terms"
                  className="font-medium text-gray-700"
                >
                  I agree to the{' '}
                  <a
                    href="#"
                    className="font-bold text-cyan-500 hover:text-cyan-600 hover:underline transition-colors duration-200"
                  >
                    Terms and Conditions
                  </a>
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold rounded-xl text-sm px-6 py-3 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-cyan-300"
            >
              🚀 Sign In Now
            </button>
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Don’t have an account?{' '}
                <Link
                  to="/register"
                  className="font-bold text-cyan-500 hover:text-cyan-600 hover:underline transition-colors duration-200"
                >
                  Create one here! 📝
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Login
