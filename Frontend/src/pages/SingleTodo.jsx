import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/solid';
import { APIAuthenticated } from '../http';

const SingleTodo = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [singleTodo, setSingleTodo] = useState(null);
    const [editMode, setEditMode] = useState(false);

    const [updatedTodo, setUpdatedTodo] = useState({
        title: '',
        description: ''
    });

    useEffect(() => {
        const fetchSingleTodo = async () => {
            try {
                const response = await APIAuthenticated.get(`/api/todo/${id}`);
                setSingleTodo(response.data.data);
                setUpdatedTodo({
                    title: response.data.data.title,
                    description: response.data.data.description
                });
            } catch (err) {
                console.log('Error on fetching the data');
            }
        };

        fetchSingleTodo();
    }, [id]);

    const handleDelete = async () => {
        try {
            await APIAuthenticated.delete(`/api/todo/delete/${id}`);
            alert('Todo deleted successfully');
            navigate('/');
        } catch (err) {
            alert('Failed to delete todo');
        }
    };
    

    const handleUpdate = async () => {
        try {
            await APIAuthenticated.patch(`/api/todo/update/${id}`, updatedTodo);
            alert('Todo updated successfully');
            setSingleTodo(updatedTodo);
            setEditMode(false);
        } catch (err) {
            alert('Failed to update todo');
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUpdatedTodo({
            ...updatedTodo,
            [name]: value
        });
    };

    if (!singleTodo) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-cyan-100 to-cyan-200 px-6">
            <div className="max-w-5xl mx-auto pt-24 pb-12">
                {/* Header Section */}
                <div className="text-center mb-8">
                    <div className="bg-white p-6 rounded-full shadow-2xl mx-auto w-24 h-24 flex items-center justify-center mb-6">
                        <svg className="h-12 w-12 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        📋 Task Details
                    </h1>
                    <p className="text-lg text-cyan-600 font-medium">
                        View and manage your task
                    </p>
                </div>

                {/* Main Task Card */}
                <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-cyan-200/50 overflow-hidden">
                    {editMode ? (
                        /* Edit Mode */
                        <div className="p-8">
                            <div className="mb-6">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">✏️ Edit Task</h2>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <label className="block mb-3 text-lg font-bold text-gray-800">
                                        📝 Task Title
                                    </label>
                                    <input
                                        name="title"
                                        className="w-full px-6 py-4 bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-xl font-bold rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 hover:border-cyan-300"
                                        value={updatedTodo.title}
                                        onChange={handleChange}
                                        placeholder="Enter task title..."
                                    />
                                </div>

                                <div>
                                    <label className="block mb-3 text-lg font-bold text-gray-800">
                                        📄 Task Description
                                    </label>
                                    <textarea
                                        name="description"
                                        rows={6}
                                        className="w-full px-6 py-4 bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-lg rounded-2xl resize-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 hover:border-cyan-300"
                                        value={updatedTodo.description}
                                        onChange={handleChange}
                                        placeholder="Enter task description..."
                                    />
                                </div>
                            </div>

                            {/* Edit Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-6 border-t border-cyan-200">
                                <button
                                    onClick={() => setEditMode(false)}
                                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-gray-300"
                                    aria-label="Cancel Edit"
                                >
                                    ❌ Cancel
                                </button>
                                <button
                                    onClick={handleUpdate}
                                    className="flex-1 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300"
                                    aria-label="Save Todo"
                                >
                                    💾 Save Changes
                                </button>
                            </div>
                        </div>
                    ) : (
                        /* View Mode */
                        <div className="p-8">
                            {/* Task Content */}
                            <div className="mb-8">
                                <div className="flex items-start justify-between mb-6">
                                    <div className="flex-1 min-w-0 pr-6">
                                        <h2 className="text-3xl font-bold text-gray-800 mb-4 leading-tight">
                                            {singleTodo.title}
                                        </h2>
                                        <div className="bg-cyan-50 rounded-2xl p-6 border-l-4 border-cyan-400">
                                            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-wrap">
                                                {singleTodo.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Task Meta Info */}
                                <div className="bg-gradient-to-r from-cyan-50 to-cyan-100 rounded-2xl p-6 mb-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="flex items-center space-x-3">
                                            <span className="text-2xl">📅</span>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-600">Created</p>
                                                <p className="text-cyan-700 font-bold">
                                                    {singleTodo.createdAt ? new Date(singleTodo.createdAt).toLocaleDateString() : 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <span className="text-2xl">🔄</span>
                                            <div>
                                                <p className="text-sm font-semibold text-gray-600">Last Updated</p>
                                                <p className="text-cyan-700 font-bold">
                                                    {singleTodo.updatedAt ? new Date(singleTodo.updatedAt).toLocaleDateString() : 'N/A'}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-cyan-200">
                                <button
                                    onClick={() => navigate('/')}
                                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-gray-300"
                                >
                                    🔙 Back to Tasks
                                </button>
                                <button
                                    onClick={() => setEditMode(true)}
                                    className="flex-1 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-cyan-300"
                                    aria-label="Edit Todo"
                                >
                                    ✏️ Edit Task
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="flex-1 bg-gradient-to-r from-red-400 to-red-500 hover:from-red-500 hover:to-red-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-red-300"
                                    aria-label="Delete Todo"
                                >
                                    🗑️ Delete Task
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SingleTodo;
