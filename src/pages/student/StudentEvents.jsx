import React, { useEffect, useState } from "react";
import API from "../../api/api.js";
import StudentNavbar from "../../components/StudentNavbar.jsx";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function StudentEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadEvents = async () => {
    try {
      const res = await API.get("/events");
      setEvents(res.data);
    } catch (err) {
      toast.error("Failed to load events");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <StudentNavbar />
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Upcoming Events</h2>
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {events.map((event) => (
              <div
                key={event._id}
                className="bg-white rounded-xl shadow p-6 hover:shadow-xl transition transform hover:-translate-y-2"
              >
                <img
                  src={event.image || "https://source.unsplash.com/600x400/?seminar"}
                  alt={event.title}
                  className="rounded-xl mb-4 w-full h-40 object-cover"
                />
                <h3 className="font-bold text-xl mb-2">{event.title}</h3>
                <p className="text-gray-600 mb-2">{event.description}</p>
                <p className="text-sm text-gray-400">Date: {new Date(event.date).toLocaleDateString()}</p>
              </div>
            ))}
            {events.length === 0 && (
              <p className="text-center col-span-full text-gray-500">
                No events available.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
