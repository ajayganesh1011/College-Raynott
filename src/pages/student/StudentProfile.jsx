import React, { useEffect, useState } from "react";
import API from "../../api/api.js";
import StudentNavbar from "../../components/StudentNavbar.jsx";

export default function StudentProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await API.get("/student/profile");
        setProfile(res.data);
      } catch (err) {
        console.error(err);
        window.location.href = "/student/login";
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <p className="text-gray-600 text-lg animate-pulse">Loading profile...</p>
    </div>
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <StudentNavbar />
      <div className="p-6">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-2xl p-8 animate-fadeIn">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">Student Profile</h2>

          <div className="grid gap-4 text-gray-700">
            <div className="flex justify-between bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-xl shadow hover:shadow-lg transition">
              <span className="font-semibold">Name:</span>
              <span>{profile.name}</span>
            </div>

            <div className="flex justify-between bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl shadow hover:shadow-lg transition">
              <span className="font-semibold">Email:</span>
              <span>{profile.email}</span>
            </div>

            <div className="flex justify-between bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-xl shadow hover:shadow-lg transition">
              <span className="font-semibold">Enroll No:</span>
              <span>{profile.enrollNo}</span>
            </div>

            <div className="flex justify-between bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-xl shadow hover:shadow-lg transition">
              <span className="font-semibold">Courses Enrolled:</span>
              <span>{profile.courses?.length || 0}</span>
            </div>
          </div>

          <button
            onClick={() => window.location.href="/student/courses"}
            className="mt-6 w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white p-3 rounded-xl font-semibold shadow-lg transition"
          >
            View My Courses
          </button>
        </div>
      </div>
    </div>
  );
}
