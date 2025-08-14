"use client";
import React, { useState } from "react";
import Image from "next/image";
import SignInModal from "@/components/modals/SignInModal";


const ProfileCard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
   const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    role: "Premium Member",
    avatar: "/after5.jpg",
    stats: {
      posts: 42,
      followers: 1024,
      following: 128,
    },
  });

  const handleLogin = () => {
    setShowModal(true)
    setIsLoggedIn(true);
    // In a real app, you would handle actual login logic here
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    // In a real app, you would handle actual logout logic here
  };

  return (
   <div className="w-full p-4 ">
     {showModal && <SignInModal onClose={() => setShowModal(false)} />}
      {isLoggedIn ? (
        <div className="flex items-center space-x-3">
          <div className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-indigo-400">
            <Image
              src={user.avatar}
              alt="Profile"
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {user.name}
            </p>
            <p className="text-xs text-gray-500 truncate">
              {user.email}
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs text-red-500 hover:text-red-700 cursor-pointer"
            title="Logout"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-gray-200 mb-2">
            <Image
              src="/after5.jpg"
              alt="Guest"
              layout="fill"
              objectFit="cover"
            />
          </div>
          <button
            onClick={handleLogin}
            className="w-full py-1 px-3 bg-indigo-600 hover:bg-indigo-700 text-white text-xs rounded-md transition-colors"
          >
            Sign In
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
