import React, { useEffect, useState } from "react";
import API from "../../api/api.js";
import StudentNavbar from "../../components/StudentNavbar.jsx";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StudentCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (err) {
      toast.error("Failed to load courses");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <StudentNavbar />
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Available Courses</h2>
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course._id}
                className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <h3 className="font-bold text-xl mb-2">{course.name}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <p className="text-sm text-gray-400">
                  Duration: {course.duration || "N/A"}
                </p>
              </div>
            ))}
            {courses.length === 0 && (
              <p className="text-center col-span-full text-gray-500">
                No courses available.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
