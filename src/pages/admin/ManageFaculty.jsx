import React, { useEffect, useState } from "react";
import API from "../../api/api";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import { Edit, Trash2 } from "lucide-react";

function ManageFaculty() {
  const [faculty, setFaculty] = useState([]);
  const [form, setForm] = useState({
    name: "",
    position: "",
    department: "",
    photo: "",
  });

  const [editId, setEditId] = useState(null);

  // Load faculty
  const loadFaculty = async () => {
    try {
      const res = await API.get("/faculty");
      setFaculty(res.data);
    } catch (error) {
      toast.error("Failed to load faculty");
    }
  };

  useEffect(() => {
    loadFaculty();
  }, []);

  // Handle Submit (Add/Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/faculty/${editId}`, form);
        toast.success("Faculty updated");
      } else {
        await API.post("/faculty", form);
        toast.success("Faculty added");
      }
      setForm({ name: "", position: "", department: "", photo: "" });
      setEditId(null);
      loadFaculty();
    } catch (error) {
      toast.error("Operation failed");
    }
  };

  // Edit Mode
  const handleEdit = (item) => {
    setForm(item);
    setEditId(item._id);
  };

  // Delete Faculty
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this faculty member?")) return;
    try {
      await API.delete(`/faculty/${id}`);
      toast.success("Deleted");
      loadFaculty();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">
      <ToastContainer />

      <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Faculty</h2>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/50 backdrop-blur-md p-6 rounded-2xl shadow-lg mb-8"
      >
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Faculty Name"
            required
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Position"
            required
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            value={form.position}
            onChange={(e) => setForm({ ...form, position: e.target.value })}
          />
          <input
            type="text"
            placeholder="Department"
            required
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
          />
          <input
            type="text"
            placeholder="Photo URL"
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            value={form.photo}
            onChange={(e) => setForm({ ...form, photo: e.target.value })}
          />
          <button
            type="submit"
            className="col-span-full bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold py-2 px-4 rounded-lg mt-2 hover:from-blue-600 hover:to-blue-800 transition"
          >
            {editId ? "Update Faculty" : "Add Faculty"}
          </button>
        </form>
      </motion.div>

      {/* Faculty Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/50 backdrop-blur-md rounded-2xl shadow-lg overflow-x-auto"
      >
        <table className="min-w-full text-left">
          <thead className="bg-blue-600 text-white rounded-t-xl">
            <tr>
              <th className="p-3">Photo</th>
              <th className="p-3">Name</th>
              <th className="p-3">Position</th>
              <th className="p-3">Department</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculty.map((f) => (
              <tr key={f._id} className="border-b hover:bg-gray-100 transition">
                <td className="p-3">
                  <img
                    src={f.photo}
                    alt={f.name}
                    className="w-16 h-16 rounded-full object-cover shadow"
                  />
                </td>
                <td className="p-3 font-semibold">{f.name}</td>
                <td className="p-3">{f.position}</td>
                <td className="p-3">{f.department}</td>
                <td className="p-3 flex gap-2">
                  <button
                    className="bg-yellow-400 p-2 rounded-lg hover:bg-yellow-500 transition flex items-center gap-1"
                    onClick={() => handleEdit(f)}
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    className="bg-red-500 p-2 rounded-lg hover:bg-red-600 transition flex items-center gap-1"
                    onClick={() => handleDelete(f._id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </td>
              </tr>
            ))}
            {faculty.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No Faculty Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

export default ManageFaculty;
