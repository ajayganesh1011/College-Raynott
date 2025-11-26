import React, { useEffect, useState } from "react";
import API from "../../api/api";
import { motion } from "framer-motion";

function ViewContacts() {
  const [contacts, setContacts] = useState([]);

  const loadContacts = async () => {
    try {
      const res = await API.get("/contact");
      setContacts(res.data);
    } catch {
      console.log("Failed to load contacts");
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Contact Messages</h2>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/50 backdrop-blur-md shadow-lg rounded-2xl overflow-x-auto"
      >
        <table className="min-w-full text-left">
          <thead className="bg-gradient-to-r from-blue-500 to-blue-700 text-white">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Message</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {contacts.map((c) => (
              <tr
                key={c._id}
                className="border-b hover:bg-gray-100 transition duration-200"
              >
                <td className="p-3 font-semibold">{c.name}</td>
                <td className="p-3">{c.email}</td>
                <td className="p-3">{c.message}</td>
                <td className="p-3">{new Date(c.createdAt).toLocaleString()}</td>
              </tr>
            ))}

            {contacts.length === 0 && (
              <tr>
                <td colSpan="4" className="text-center py-6 text-gray-500">
                  No Messages Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
}

export default ViewContacts;
