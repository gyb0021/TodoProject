import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // Check authentication status on component mount and route changes
    useEffect(() => {
        const checkAuthStatus = () => {
            const token = localStorage.getItem("token");
            setIsLoggedIn(!!token);
        };

        checkAuthStatus();
    }, [location]); // Re-run when location changes

    // Listen for storage changes (when token is added/removed in other tabs)
    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'token') {
                const token = localStorage.getItem("token");
                setIsLoggedIn(!!token);
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        navigate("/login");
    };

    return (
        <nav className="bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 shadow-xl border-b-4 border-cyan-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo Section */}
                    <div className="flex items-center space-x-4">
                        <Link to="/" className="flex items-center group">
                            <div className="bg-white p-2 rounded-full shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-110">
                                <svg className="h-8 w-8 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <h1 className="text-2xl font-bold text-white tracking-tight">TaskMaster</h1>
                                <p className="text-xs text-cyan-100">Organize Your Life</p>
                            </div>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link
                            to="/"
                            className="text-white hover:text-cyan-100 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
                        >
                            🏠 Home
                        </Link>
                        {isLoggedIn && (
                            <Link
                                to="/createTodo"
                                className="text-white hover:text-cyan-100 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 backdrop-blur-sm"
                            >
                                ➕ Add Task
                            </Link>
                        )}
                    </div>

                    {/* Auth Buttons */}
                    <div className="flex items-center space-x-3">
                        {!isLoggedIn ? (
                            <>
                                <Link
                                    to="/register"
                                    className="hidden sm:inline-flex items-center px-4 py-2 border-2 border-white text-white text-sm font-medium rounded-full hover:bg-white hover:text-cyan-500 transition-all duration-300 transform hover:scale-105"
                                >
                                    Sign Up
                                </Link>
                                <Link
                                    to="/login"
                                    className="inline-flex items-center px-6 py-2 bg-white text-cyan-500 text-sm font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-cyan-50 transition-all duration-300 transform hover:scale-105"
                                >
                                    Login
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/profile"
                                    className="hidden sm:inline-flex items-center px-4 py-2 border-2 border-white text-white text-sm font-medium rounded-full hover:bg-white hover:text-cyan-500 transition-all duration-300 transform hover:scale-105"
                                >
                                    👤 Profile
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="inline-flex items-center px-6 py-2 bg-red-500 text-white text-sm font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-red-600 transition-all duration-300 transform hover:scale-105"
                                >
                                    🚪 Logout
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden bg-white/10 backdrop-blur-sm">
                <div className="px-4 py-3 space-y-2">
                    <Link
                        to="/"
                        className="block text-white hover:text-cyan-100 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                    >
                        🏠 Home
                    </Link>
                    {isLoggedIn && (
                        <Link
                            to="/createTodo"
                            className="block text-white hover:text-cyan-100 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                        >
                            ➕ Add Task
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
