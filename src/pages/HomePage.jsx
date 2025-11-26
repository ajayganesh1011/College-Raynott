import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import API from "../api/api.js";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AOS from "aos";
import "aos/dist/aos.css";

export default function HomePage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
  }, []);

  const submitContact = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/contact", form);
      toast.success("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error("Failed to send message");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="scroll-smooth">
      <Navbar />
      <ToastContainer />

      {/* HERO CAROUSEL */}
      <div className="relative">
        <div className="w-full h-[85vh] overflow-hidden">
          <div className="carousel w-full h-full relative">
            <div className="carousel-item w-full h-full">
              <img
                src="https://source.unsplash.com/1600x900/?university,campus"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="carousel-item w-full h-full">
              <img
                src="https://source.unsplash.com/1600x900/?students,education"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="carousel-item w-full h-full">
              <img
                src="https://source.unsplash.com/1600x900/?library,study"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
          <h1
            className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg"
            data-aos="fade-down"
          >
            Welcome to Raynott College
          </h1>
          <p
            className="text-lg md:text-xl max-w-2xl"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            Excellence in academics, innovation, and student life.
          </p>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2
          className="text-3xl font-bold text-center mb-10"
          data-aos="fade-up"
        >
          Why Choose Raynott?
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: "World-Class Curriculum", desc: "Expert-designed academic programs with industry partnerships." },
            { title: "Top Faculty", desc: "Internationally recognized professors and researchers." },
            { title: "Vibrant Campus", desc: "Clubs, sports, events, festivals—something for every student." },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              data-aos="fade-up"
              data-aos-delay={i * 200}
            >
              <h3 className="font-bold text-xl">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* DEPARTMENTS */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2
            className="text-3xl text-center font-bold mb-10"
            data-aos="fade-up"
          >
            Our Departments
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {["Engineering", "Business", "Medical Science", "Arts & Humanities"].map((dept, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center transition"
                data-aos="fade-up"
                data-aos-delay={i * 150}
              >
                <h3 className="font-semibold text-xl">{dept}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2
          className="text-3xl font-bold text-center mb-10"
          data-aos="fade-up"
        >
          Featured Courses
        </h2>
        <div className="carousel w-full space-x-4 flex overflow-x-auto pb-4">
          {["Computer Science","Business Management","Mechanical Engineering","Biotechnology","Psychology"].map((course, idx) => (
            <div
              key={idx}
              className="carousel-item min-w-[280px] bg-white shadow rounded-xl p-6 hover:shadow-lg transition"
              data-aos="fade-right"
              data-aos-delay={idx*150}
            >
              <h3 className="font-bold text-xl mb-2">{course}</h3>
              <p className="text-gray-600">
                Learn with hands-on projects, labs, and industry experts.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CAMPUS LIFE */}
      <section
        className="h-[60vh] bg-fixed bg-center bg-cover flex items-center justify-center text-white text-center"
        style={{ backgroundImage:"url('https://source.unsplash.com/1600x900/?college,campus')" }}
      >
        <div
          className="bg-black/50 px-6 py-10 rounded-xl"
          data-aos="zoom-in"
        >
          <h2 className="text-4xl font-bold mb-4">Campus Life at Raynott</h2>
          <p className="max-w-2xl">
            A vibrant environment full of creativity, excellence, and growth.
          </p>
        </div>
      </section>

      {/* FACULTY */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up">Meet Our Faculty</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow hover:shadow-xl transition p-6 text-center"
              data-aos="fade-up"
              data-aos-delay={i*150}
            >
              <img
                src={`https://source.unsplash.com/200x200/?portrait,professor,${i}`}
                className="w-32 h-32 mx-auto rounded-full object-cover"
              />
              <h3 className="font-bold text-xl mt-4">Dr. John Doe {i}</h3>
              <p className="text-gray-500">Senior Professor, Engineering</p>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up">Upcoming Events</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[1,2,3].map((i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                data-aos="fade-up"
                data-aos-delay={i*150}
              >
                <img
                  src={`https://source.unsplash.com/600x400/?seminar,event,${i}`}
                  className="rounded-xl mb-4 w-full h-40 object-cover"
                />
                <h3 className="font-bold text-xl mb-2">Event Title {i}</h3>
                <p className="text-gray-600">
                  Join us for a workshop, seminar, or cultural event.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="py-16 bg-gradient-to-r from-blue-100 to-blue-200">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up">Contact Us</h2>
          <form
            onSubmit={submitContact}
            className="bg-white/70 backdrop-blur-md p-8 rounded-3xl shadow-xl grid gap-4"
            data-aos="fade-up"
          >
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
            <textarea
              placeholder="Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows="5"
              className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white p-3 rounded-lg font-semibold transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
