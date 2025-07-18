import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { APIAuthenticated } from '../http';

const CreateToDo = () => {
  const navigate = useNavigate();

  const [todoData, setTodoData] = useState({
    title: "",
    description: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTodoData({
      ...todoData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await APIAuthenticated.post("/api/todo/create", todoData);
      alert("Todo created successfully");
      navigate("/");
    } catch (error) {
      alert("Error creating todo. Please try again.");
    }
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-cyan-50 via-cyan-100 to-cyan-200 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-2xl">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="bg-white p-6 rounded-full shadow-2xl mx-auto w-24 h-24 flex items-center justify-center mb-6">
            <svg className="h-12 w-12 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            ✨ Create New Task
          </h1>
          <p className="text-lg text-cyan-600 font-medium">
            Add a new task to your productivity ocean
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-cyan-200/50 p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Title Field */}
            <div>
              <label htmlFor="title" className="block mb-3 text-lg font-bold text-gray-800">
                📝 Task Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={todoData.title}
                onChange={handleChange}
                placeholder="What needs to be done?"
                required
                className="w-full px-6 py-4 bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-lg rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 hover:border-cyan-300 placeholder-cyan-400"
              />
            </div>

            {/* Description Field */}
            <div>
              <label htmlFor="description" className="block mb-3 text-lg font-bold text-gray-800">
                📄 Task Description
              </label>
              <textarea
                id="description"
                name="description"
                value={todoData.description}
                onChange={handleChange}
                placeholder="Describe your task in detail..."
                required
                rows={6}
                className="w-full px-6 py-4 bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-lg rounded-2xl resize-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all duration-300 hover:border-cyan-300 placeholder-cyan-400"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-gray-300"
              >
                🔙 Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-cyan-300"
              >
                🚀 Create Task
              </button>
            </div>
          </form>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-cyan-200/50">
          <h3 className="text-lg font-bold text-gray-800 mb-3">💡 Pro Tips:</h3>
          <ul className="space-y-2 text-cyan-700">
            <li className="flex items-center">
              <span className="mr-2">•</span>
              <span>Use clear, actionable titles for better organization</span>
            </li>
            <li className="flex items-center">
              <span className="mr-2">•</span>
              <span>Add detailed descriptions to track your progress</span>
            </li>
            <li className="flex items-center">
              <span className="mr-2">•</span>
              <span>Break large tasks into smaller, manageable steps</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CreateToDo;
