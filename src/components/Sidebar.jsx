import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  Grid,
  BookOpen,
  Users,
  CalendarDays,
  Building,
  Inbox,
  LogOut
} from "lucide-react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const logout = () => {
    localStorage.clear();
    window.location.href = "/admin/login";
  };

  const menuItems = [
    { name: "Dashboard", icon: <Grid size={20} />, path: "/admin/dashboard" },
    { name: "Courses", icon: <BookOpen size={20} />, path: "/admin/courses" },
    { name: "Faculty", icon: <Users size={20} />, path: "/admin/faculty" },
    { name: "Events", icon: <CalendarDays size={20} />, path: "/admin/events" },
    { name: "Departments", icon: <Building size={20} />, path: "/admin/departments" },
    { name: "Contacts", icon: <Inbox size={20} />, path: "/admin/contacts" }
  ];

  return (
    <aside
      className={`${
        collapsed ? "w-20" : "w-64"
      } transition-all duration-300 bg-gradient-to-b from-gray-900/90 to-gray-800/90 text-white min-h-screen p-4 flex flex-col`}
    >
      {/* Logo / Brand */}
      <div className="flex items-center justify-between mb-6">
        {!collapsed && <h2 className="text-2xl font-bold">Raynott Admin</h2>}
        <button
          className="text-gray-400 hover:text-white transition"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? "→" : "←"}
        </button>
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-2 flex-1">
        {menuItems.map((item, i) => (
          <NavLink
            key={i}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded-lg transition-colors ${
                isActive
                  ? "bg-gradient-to-r from-blue-500 to-blue-700 shadow-lg"
                  : "hover:bg-gray-700/70"
              }`
            }
          >
            {item.icon}
            {!collapsed && <span className="font-medium">{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Logout Button */}
      <button
        onClick={logout}
        className="mt-6 flex items-center gap-2 justify-center bg-red-600 hover:bg-red-700 p-2 rounded-lg transition"
      >
        <LogOut size={18} />
        {!collapsed && <span>Logout</span>}
      </button>
    </aside>
  );
}
