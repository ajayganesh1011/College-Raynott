import React, { useState } from "react";
import API from "../../api/api.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StudentRegister() {
  const [form, setForm] = useState({ name:"", enrollNo:"", email:"", password:"" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/student/register", form);
      toast.success("Registered successfully! Please login.");
      setTimeout(() => window.location.href = "/student/login", 2000);
    } catch (err) {
      toast.error("Registration failed. Try again!");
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
        <h2 className="text-3xl font-bold text-center text-gray-800">Student Registration</h2>

        <input
          placeholder="Full Name"
          value={form.name}
          onChange={e=>setForm({...form,name:e.target.value})}
          className="border p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 transition"
          required
        />
        <input
          placeholder="Enrollment Number"
          value={form.enrollNo}
          onChange={e=>setForm({...form,enrollNo:e.target.value})}
          className="border p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 transition"
          required
        />
        <input
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={e=>setForm({...form,email:e.target.value})}
          className="border p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400 transition"
          required
        />
        <input
          placeholder="Password"
          type="password"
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
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
}
