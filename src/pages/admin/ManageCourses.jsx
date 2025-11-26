import React, { useEffect, useState } from "react";
import Sidebar from "../../components/Sidebar.jsx";
import API from "../../api/api.js";

export default function ManageCourses() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title:"", description:"", department:"", duration:"" });
  const [editId, setEditId] = useState(null);

  const load = async () => {
    try {
      const res = await API.get("/courses");
      setList(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(()=>{ load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/courses/${editId}`, form);
      } else {
        await API.post("/courses", form);
      }
      setForm({ title:"", description:"", department:"", duration:"" });
      setEditId(null);
      load();
    } catch (err) { console.error(err); }
  };

  const edit = (c) => { setForm(c); setEditId(c._id); };
  const remove = async (id) => { if(!confirm("Delete?")) return; await API.delete(`/courses/${id}`); load(); };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <h1 className="text-2xl font-bold mb-4">Manage Courses</h1>

        <form onSubmit={submit} className="bg-white p-4 rounded shadow mb-6 grid gap-3">
          <input name="title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Title" className="border p-2 rounded"/>
          <input name="department" value={form.department} onChange={e=>setForm({...form,department:e.target.value})} placeholder="Department" className="border p-2 rounded"/>
          <input name="duration" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})} placeholder="Duration" className="border p-2 rounded"/>
          <textarea name="description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Description" className="border p-2 rounded"/>
          <button className="bg-blue-600 text-white p-2 rounded">{editId ? "Update" : "Add"} Course</button>
        </form>

        <div className="bg-white p-4 rounded shadow">
          {list.map(c => (
            <div key={c._id} className="flex justify-between items-center border-b py-3">
              <div>
                <h3 className="font-bold">{c.title}</h3>
                <p className="text-sm">{c.department} • {c.duration}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>edit(c)} className="bg-yellow-500 text-white px-3 py-1 rounded">Edit</button>
                <button onClick={()=>remove(c._id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
