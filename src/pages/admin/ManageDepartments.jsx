import React, { useEffect, useState } from "react";
import API from "../../api/api";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import { Edit, Trash2 } from "lucide-react";

function ManageDepartments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editId, setEditId] = useState(null);

  const loadDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data);
    } catch {
      toast.error("Failed to load departments");
    }
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/departments/${editId}`, form);
        toast.success("Department updated");
      } else {
        await API.post("/departments", form);
        toast.success("Department added");
      }
      setForm({ name: "", description: "" });
      setEditId(null);
      loadDepartments();
    } catch {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (dept) => {
    setForm(dept);
    setEditId(dept._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this department?")) return;
    try {
      await API.delete(`/departments/${id}`);
      toast.success("Deleted");
      loadDepartments();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">
      <ToastContainer />
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Departments</h2>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/50 backdrop-blur-md p-6 rounded-2xl shadow-lg mb-8"
      >
        <form onSubmit={handleSubmit} className="grid gap-4">
          <input
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            placeholder="Department Name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <textarea
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            rows="3"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          ></textarea>
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold py-2 px-4 rounded-lg hover:from-blue-600 hover:to-blue-800 transition"
          >
            {editId ? "Update Department" : "Add Department"}
          </button>
        </form>
      </motion.div>

      {/* Departments Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/50 backdrop-blur-md rounded-2xl shadow-lg overflow-x-auto"
      >
        <table className="min-w-full text-left">
          <thead className="bg-blue-600 text-white rounded-t-xl">
            <tr>
              <th className="p-3">Department</th>
              <th className="p-3">Description</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((d) => (
              <tr key={d._id} className="border-b hover:bg-gray-100 transition">
                <td className="p-3 font-semibold">{d.name}</td>
                <td className="p-3">{d.description}</td>
                <td className="p-3 flex gap-2">
                  <button
                    className="bg-yellow-400 p-2 rounded-lg hover:bg-yellow-500 transition flex items-center gap-1"
                    onClick={() => handleEdit(d)}
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    className="bg-red-500 p-2 rounded-lg hover:bg-red-600 transition flex items-center gap-1"
                    onClick={() => handleDelete(d._id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </td>
              </tr>
            ))}
            {departments.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-6 text-gray-500">
                  No Departments Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

export default ManageDepartments;
