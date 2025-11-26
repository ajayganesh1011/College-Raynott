import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar.jsx";
import API from "../../api/api.js";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Users, CalendarDays, Building } from "lucide-react";

export default function AdminDashboard() {
  const [counts, setCounts] = useState({
    courses: 0,
    faculty: 0,
    events: 0,
    departments: 0,
    students: 0,
  });

  useEffect(() => {
    const load = async () => {
      try {
        const [courses, faculty, events, departments] = await Promise.all([
          API.get("/courses"),
          API.get("/faculty"),
          API.get("/events"),
          API.get("/departments"),
        ]);

        setCounts({
          courses: courses.data.length,
          faculty: faculty.data.length,
          events: events.data.length,
          departments: departments.data.length,
          students: 0,
        });
      } catch (err) {
        console.error(err);
      }
    };

    load();
  }, []);

  const cards = [
    {
      title: "Courses",
      count: counts.courses,
      icon: <BookOpen size={36} />,
      link: "/admin/courses",
      color: "from-blue-500 to-blue-700",
    },
    {
      title: "Faculty",
      count: counts.faculty,
      icon: <Users size={36} />,
      link: "/admin/faculty",
      color: "from-purple-500 to-purple-700",
    },
    {
      title: "Events",
      count: counts.events,
      icon: <CalendarDays size={36} />,
      link: "/admin/events",
      color: "from-rose-500 to-rose-700",
    },
    {
      title: "Departments",
      count: counts.departments,
      icon: <Building size={36} />,
      link: "/admin/departments",
      color: "from-green-500 to-green-700",
    },
  ];

  return (
    <div className="flex">
      <Sidebar />

      <div className="flex-1 p-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-200">
        <h1 className="text-4xl font-bold mb-8 text-gray-900">
          Admin Dashboard
        </h1>

        {/* Modern Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="rounded-2xl shadow-lg p-6 bg-white/40 backdrop-blur-xl border border-white/30
                         hover:shadow-2xl hover:bg-white/60 cursor-pointer transform"
            >
              <Link to={card.link}>
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-md`}
                >
                  {card.icon}
                </div>

                <h3 className="mt-4 text-xl font-semibold text-gray-800">
                  {card.title}
                </h3>

                <p className="text-4xl font-bold mt-2 text-gray-900">
                  {card.count}
                </p>

                <span className="inline-block mt-4 text-sm text-blue-700 underline">
                  Manage →
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
