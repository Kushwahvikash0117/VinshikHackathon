// src/components/Topbar.jsx
import React from "react";
import { Bell, Settings } from "lucide-react";
import profilePic from "../assets/profile.jpg";

const Topbar = () => {
  return (
    <div className="w-full h-16 bg-white shadow-md flex items-center justify-end px-4 sm:px-6 sticky top-0 z-40">
      <div className="flex items-center space-x-4 sm:space-x-6">
        <Bell className="w-6 h-6 text-gray-600 cursor-pointer hover:text-gray-800" />
        <Settings className="w-6 h-6 text-gray-600 cursor-pointer hover:text-gray-800" />
        <img
          src={profilePic}
          alt="Profile"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Topbar;
