import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          Raynott College
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 font-medium text-gray-700">
          <Link to="/" className="hover:text-blue-600 transition duration-300">
            Home
          </Link>
          <Link
            to="/student/login"
            className="hover:text-blue-600 transition duration-300"
          >
            Student
          </Link>
          <Link
            to="/admin/login"
            className="hover:text-blue-600 transition duration-300"
          >
            Admin
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          {open ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white shadow-lg absolute w-full left-0 top-16 animate-slide-down">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block px-6 py-3 hover:bg-blue-50 transition"
          >
            Home
          </Link>
          <Link
            to="/student/login"
            onClick={() => setOpen(false)}
            className="block px-6 py-3 hover:bg-blue-50 transition"
          >
            Student
          </Link>
          <Link
            to="/admin/login"
            onClick={() => setOpen(false)}
            className="block px-6 py-3 hover:bg-blue-50 transition"
          >
            Admin
          </Link>
        </div>
      )}

      <style>
        {`
          @keyframes slide-down {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-slide-down {
            animation: slide-down 0.3s ease-out forwards;
          }
        `}
      </style>
    </nav>
  );
}
