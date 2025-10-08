import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
  const isMenuopen = useSelector((store) => store.app.isMenuopen);
  if (!isMenuopen) return null;

  return (
    <div className="w-56 md:w-64 lg:w-72 bg-white p-4 h-screen overflow-y-auto no-scrollbar fixed left-0 top-16 z-40">
      {/* Main Links */}
      <ul className="space-y-2 text-gray-700 text-base font-medium">
        <li>
          <Link to="/" className="flex items-center p-2 rounded hover:bg-gray-200">
            Home
          </Link>
        </li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">
          Shorts
        </li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">
          Videos
        </li>
      </ul>

      {/* Subscriptions */}
      <h2 className="font-bold text-gray-800 mt-6 mb-2 text-sm uppercase">
        Subscriptions
      </h2>
      <ul className="space-y-2 text-gray-700 text-base">
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Music</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Sports</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Gaming</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Movies</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">News</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Travel</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Tech</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Lifestyle</li>
      </ul>

      {/* Watch Later */}
      <h2 className="font-bold text-gray-800 mt-6 mb-2 text-sm uppercase">
        Watch Later
      </h2>
      <ul className="space-y-2 text-gray-700 text-base">
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Music</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Sports</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Gaming</li>
        <li className="flex items-center p-2 rounded hover:bg-gray-200 cursor-pointer">Movies</li>
      </ul>
    </div>
  );
};

export default Sidebar;