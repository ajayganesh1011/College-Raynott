import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

/* pages & components - simple imports */
import HomePage from "./pages/HomePage.jsx";

/* Admin */
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import ManageCourses from "./pages/admin/ManageCourses.jsx";
import ManageFaculty from "./pages/admin/ManageFaculty.jsx";
import ManageEvents from "./pages/admin/ManageEvents.jsx";
import ManageDepartments from "./pages/admin/ManageDepartments.jsx";
import ViewContacts from "./pages/admin/ViewContacts.jsx";

/* Student */
import StudentLogin from "./pages/student/StudentLogin.jsx";
import StudentRegister from "./pages/student/StudentRegister.jsx";
import StudentProfile from "./pages/student/StudentProfile.jsx";
import StudentCourses from "./pages/student/StudentCourses.jsx";
import StudentEvents from "./pages/student/StudentEvents.jsx";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");
  if (!token) return <Navigate to={role === "admin" ? "/admin/login" : "/student/login"} />;
  if (role && userRole !== role) return <Navigate to="/" />;
  return children;
};

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/courses" element={<ProtectedRoute role="admin"><ManageCourses /></ProtectedRoute>} />
      <Route path="/admin/faculty" element={<ProtectedRoute role="admin"><ManageFaculty /></ProtectedRoute>} />
      <Route path="/admin/events" element={<ProtectedRoute role="admin"><ManageEvents /></ProtectedRoute>} />
      <Route path="/admin/departments" element={<ProtectedRoute role="admin"><ManageDepartments /></ProtectedRoute>} />
      <Route path="/admin/contacts" element={<ProtectedRoute role="admin"><ViewContacts /></ProtectedRoute>} />

      {/* Student */}
      <Route path="/student/login" element={<StudentLogin />} />
      <Route path="/student/register" element={<StudentRegister />} />
      <Route path="/student/profile" element={<ProtectedRoute role="student"><StudentProfile /></ProtectedRoute>} />
      <Route path="/student/courses" element={<ProtectedRoute role="student"><StudentCourses /></ProtectedRoute>} />
      <Route path="/student/events" element={<ProtectedRoute role="student"><StudentEvents /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
