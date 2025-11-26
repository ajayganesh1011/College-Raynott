import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

export default function StudentNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMenu = () => setMobileOpen(!mobileOpen);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/student/login";
  };

  const navLinks = [
    { name: "Courses", path: "/student/courses" },
    { name: "Events", path: "/student/events" },
    { name: "Profile", path: "/student/profile" },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-800 to-indigo-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="font-extrabold text-xl md:text-2xl tracking-wider">
          Raynott College
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="hover:text-gray-300 transition-colors duration-200 font-medium"
            >
              {link.name}
            </Link>
          ))}
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg shadow-md transition"
          >
            Logout
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={toggleMenu}>
          {mobileOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-indigo-900/95 backdrop-blur-md px-6 py-4 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className="text-white hover:text-gray-300 font-medium text-lg transition"
            >
              {link.name}
            </Link>
          ))}
          <button
            onClick={logout}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
