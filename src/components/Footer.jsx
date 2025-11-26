import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-10">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Logo and copyright */}
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-blue-400">Raynott College</h2>
          <p className="mt-2 text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} All Rights Reserved
          </p>
        </div>

        {/* Navigation links */}
        <div className="flex space-x-6">
          <a href="/" className="hover:text-blue-400 transition">Home</a>
          <a href="/student/login" className="hover:text-blue-400 transition">Student</a>
          <a href="/admin/login" className="hover:text-blue-400 transition">Admin</a>
        </div>

        {/* Social icons */}
        <div className="flex space-x-4">
          <a href="#" className="hover:text-blue-400 transition"><FaFacebookF /></a>
          <a href="#" className="hover:text-blue-400 transition"><FaTwitter /></a>
          <a href="#" className="hover:text-blue-400 transition"><FaLinkedinIn /></a>
          <a href="#" className="hover:text-blue-400 transition"><FaInstagram /></a>
        </div>

      </div>

      {/* Small footer note */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        Designed with ❤️ for a premium university experience
      </div>
    </footer>
  );
}
