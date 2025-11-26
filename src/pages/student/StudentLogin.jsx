import React, { useState } from "react";
import API from "../../api/api.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StudentLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await API.post("/student/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "student");
      toast.success("Login successful!");
      setTimeout(() => window.location.href = "/student/profile", 1500);
    } catch (err) {
      toast.error("Invalid credentials");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200 px-4">
      <ToastContainer />
      <form
        onSubmit={submit}
        className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-md grid gap-6 animate-fadeIn"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">Student Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e=>setForm({...form,email:e.target.value})}
          className="border p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 transition"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={e=>setForm({...form,password:e.target.value})}
          className="border p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 transition"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-semibold p-4 rounded-xl transition shadow-lg"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="text-center">
          <a href="/student/register" className="text-blue-600 hover:underline transition">
            Don't have an account? Register
          </a>
        </div>
      </form>
    </div>
  );
}
