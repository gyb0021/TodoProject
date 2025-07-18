import React, { useEffect, useState } from 'react';
import { APIAuthenticated } from '../http';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    username: ''
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await APIAuthenticated.get("/api/profile");
        setUser(response.data.data);
        setUserData({ username: response.data.data.username });
      } catch (err) {
        console.log("Error on fetching the data");
      }
    };

    fetchUserProfile();
  }, []);

  // Generic handleChange for any input with name attribute
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value,
    });
  };

  const handleUpdate = async () => {
    try {
      await APIAuthenticated.patch(
        `/api/updateUser/${user._id}`,
        { username: userData.username } // send updated username
      );
      alert("Username updated successfully");
      setUser({ ...user, username: userData.username }); 
      setIsEditing(false);
    } catch (err) {
      alert("Failed to update username");
    }
  };

  if (!user) return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-cyan-100 to-cyan-200 flex items-center justify-center">
      <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-cyan-200/50 p-8">
        <div className="flex items-center space-x-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500"></div>
          <p className="text-lg font-semibold text-gray-700">Loading your profile...</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-cyan-100 to-cyan-200 px-6 py-12">
      <div className="max-w-4xl mx-auto pt-16">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="bg-white p-6 rounded-full shadow-2xl mx-auto w-24 h-24 flex items-center justify-center mb-6">
            <svg className="h-12 w-12 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            👤 Your Profile
          </h1>
          <p className="text-lg text-cyan-600 font-medium">
            Manage your account information
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border border-cyan-200/50 overflow-hidden">
          {/* Banner Section */}
          <div className="h-48 bg-gradient-to-r from-cyan-400 via-cyan-500 to-cyan-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/80 to-cyan-600/80"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <svg className="h-16 w-16 mx-auto mb-4 opacity-30" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                <h2 className="text-2xl font-bold opacity-50">TaskMaster Profile</h2>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center -mt-20 mb-8">
            <div className="relative">
              <div className="w-40 h-40 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-full p-1 shadow-2xl">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                  <svg className="h-20 w-20 text-cyan-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-400 rounded-full p-2 shadow-lg">
                <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

          {/* User Information */}
          <div className="px-8 pb-8">
            {isEditing ? (
              <div className="text-center space-y-6">
                <div>
                  <label className="block mb-3 text-lg font-bold text-gray-800">
                    ✏️ Edit Username
                  </label>
                  <input
                    type="text"
                    name="username"
                    value={userData.username}
                    onChange={handleChange}
                    className="w-full max-w-md mx-auto bg-cyan-50 border-2 border-cyan-200 text-gray-900 text-xl font-bold rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 block p-4 text-center transition-all duration-300 hover:border-cyan-300"
                    autoFocus
                    placeholder="Enter your username"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setUserData({ username: user.username });
                    }}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-gray-300"
                  >
                    ❌ Cancel
                  </button>
                  <button
                    onClick={handleUpdate}
                    className="flex-1 bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold py-3 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-300"
                  >
                    💾 Save Changes
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <div>
                  <h2
                    className="text-3xl font-bold text-gray-800 cursor-pointer hover:text-cyan-600 transition-colors duration-300 mb-2"
                    onClick={() => setIsEditing(true)}
                    title="Click to edit username"
                  >
                    {user.username}
                  </h2>
                  <p className="text-lg text-cyan-600 font-medium mb-6">{user.email || 'No email available'}</p>
                </div>

                {/* Profile Stats */}
                <div className="bg-gradient-to-r from-cyan-50 to-cyan-100 rounded-2xl p-6 mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-600">👤</div>
                      <div className="text-sm font-semibold text-gray-600 mt-1">Profile</div>
                      <div className="text-cyan-700 font-bold">Active</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-600">📅</div>
                      <div className="text-sm font-semibold text-gray-600 mt-1">Member Since</div>
                      <div className="text-cyan-700 font-bold">
                        {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-600">🌊</div>
                      <div className="text-sm font-semibold text-gray-600 mt-1">Status</div>
                      <div className="text-cyan-700 font-bold">TaskMaster</div>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-gradient-to-r from-cyan-400 to-cyan-500 hover:from-cyan-500 hover:to-cyan-600 text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-cyan-300"
                >
                  ✏️ Edit Profile
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
