import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API } from '../http';

const Home = () => {

    const [todos, setTodos] = useState([]);

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const response = await API.get("/api/todo/getAll");
                setTodos(response.data.data);
            } catch (err) {
                console.log("Error on fetching the data");
            }
        };

        fetchTodos();
    }, []);

    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-cyan-100 to-cyan-200">
                <div className="max-w-4xl mx-auto pt-24 pb-12 px-4">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <div className="bg-white p-6 rounded-full shadow-2xl mx-auto w-24 h-24 flex items-center justify-center mb-6">
                            <svg className="h-12 w-12 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <h1 className="text-4xl font-bold text-gray-800 mb-4">
                            🌊 Your Task Ocean
                        </h1>
                        <p className="text-lg text-cyan-600 font-medium">
                            Dive into productivity with your personalized task management
                        </p>
                    </div>

                    {/* Tasks Container */}
                    <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl border border-cyan-200/50 p-8">
                        {todos.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="bg-cyan-100 p-8 rounded-full mx-auto w-32 h-32 flex items-center justify-center mb-6">
                                    <svg className="h-16 w-16 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-bold text-gray-700 mb-4">No tasks yet!</h3>
                                <p className="text-cyan-600 mb-6">Start your productivity journey by creating your first task</p>
                                <Link
                                    to="/createTodo"
                                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                                >
                                    ✨ Create Your First Task
                                </Link>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-2xl font-bold text-gray-800">
                                        📝 Your Tasks ({todos.length})
                                    </h2>
                                    <Link
                                        to="/createTodo"
                                        className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                                    >
                                        ➕ Add New
                                    </Link>
                                </div>

                                <div className="grid gap-6">
                                    {todos.map((todo) => (
                                        <Link to={`singleTodo/${todo._id}`} key={todo._id}>
                                            <div className="group bg-gradient-to-r from-white to-cyan-50 border-2 border-cyan-200 hover:border-cyan-400 hover:shadow-xl transition-all duration-300 p-6 rounded-2xl cursor-pointer transform hover:scale-[1.02]">
                                                <div className="flex items-start justify-between">
                                                    <div className="flex-1">
                                                        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-cyan-700 transition-colors duration-300">
                                                            {todo.title}
                                                        </h3>
                                                        <p className="text-gray-600 mb-4 leading-relaxed">
                                                            {todo.description}
                                                        </p>
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center space-x-2">
                                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-cyan-100 text-cyan-700">
                                                                    📅 Task
                                                                </span>
                                                            </div>
                                                            <div className="text-sm text-cyan-600 font-medium">
                                                                Updated: {new Date(todo.updatedAt).toLocaleDateString()}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                        <svg className="h-6 w-6 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                        </svg>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Footer Stats */}
                    <div className="mt-8 text-center">
                        <div className="inline-flex items-center space-x-6 bg-white/60 backdrop-blur-sm rounded-2xl px-8 py-4 border border-cyan-200/50">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-cyan-600">{todos.length}</div>
                                <div className="text-sm text-gray-600">Total Tasks</div>
                            </div>
                            <div className="w-px h-8 bg-cyan-200"></div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-cyan-600">🌊</div>
                                <div className="text-sm text-gray-600">Stay Organized</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;
