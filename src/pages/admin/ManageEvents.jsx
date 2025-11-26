import React, { useEffect, useState } from "react";
import API from "../../api/api";
import { ToastContainer, toast } from "react-toastify";
import { motion } from "framer-motion";
import { Edit, Trash2 } from "lucide-react";

function ManageEvents() {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "",
    date: "",
    description: "",
    image: "",
  });
  const [editId, setEditId] = useState(null);

  // Load events
  const loadEvents = async () => {
    try {
      const res = await API.get("/events");
      setEvents(res.data);
    } catch {
      toast.error("Failed to load events");
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/events/${editId}`, form);
        toast.success("Event updated");
      } else {
        await API.post("/events", form);
        toast.success("Event added");
      }
      setForm({ title: "", date: "", description: "", image: "" });
      setEditId(null);
      loadEvents();
    } catch {
      toast.error("Operation failed");
    }
  };

  const handleEdit = (eventData) => {
    setForm(eventData);
    setEditId(eventData._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await API.delete(`/events/${id}`);
      toast.success("Deleted");
      loadEvents();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">
      <ToastContainer />
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Manage Events</h2>

      {/* Form Card */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/50 backdrop-blur-md p-6 rounded-2xl shadow-lg mb-8"
      >
        <form className="grid md:grid-cols-2 gap-4" onSubmit={handleSubmit}>
          <input
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            placeholder="Event Title"
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            type="date"
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <input
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            placeholder="Event Image URL"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
          />
          <textarea
            className="border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-400 md:col-span-2"
            rows="3"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          ></textarea>

          <button
            type="submit"
            className="col-span-full bg-gradient-to-r from-blue-500 to-blue-700 text-white font-semibold py-2 px-4 rounded-lg mt-2 hover:from-blue-600 hover:to-blue-800 transition"
          >
            {editId ? "Update Event" : "Add Event"}
          </button>
        </form>
      </motion.div>

      {/* Events Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white/50 backdrop-blur-md rounded-2xl shadow-lg overflow-x-auto"
      >
        <table className="min-w-full text-left">
          <thead className="bg-blue-600 text-white rounded-t-xl">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Title</th>
              <th className="p-3">Date</th>
              <th className="p-3">Description</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e._id} className="border-b hover:bg-gray-100 transition">
                <td className="p-3">
                  <img
                    src={e.image}
                    alt={e.title}
                    className="w-16 h-16 rounded-lg object-cover shadow"
                  />
                </td>
                <td className="p-3 font-semibold">{e.title}</td>
                <td className="p-3">{e.date}</td>
                <td className="p-3">{e.description}</td>
                <td className="p-3 flex gap-2">
                  <button
                    className="bg-yellow-400 p-2 rounded-lg hover:bg-yellow-500 transition flex items-center gap-1"
                    onClick={() => handleEdit(e)}
                  >
                    <Edit size={16} /> Edit
                  </button>
                  <button
                    className="bg-red-500 p-2 rounded-lg hover:bg-red-600 transition flex items-center gap-1"
                    onClick={() => handleDelete(e._id)}
                  >
                    <Trash2 size={16} /> Delete
                  </button>
                </td>
              </tr>
            ))}

            {events.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-6 text-gray-500">
                  No Events Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

export default ManageEvents;
