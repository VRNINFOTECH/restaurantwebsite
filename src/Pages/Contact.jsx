// src/pages/Contact.jsx
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Button from "../components/Button UI/GlowButton";
import { Link } from "react-router-dom";

const RESERVATION_STORE = "vrn_table_reservations_v1";

/* small email validator */
function smallValidateEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

/* small phone validator (allow digits, spaces, +, -) */
function smallValidatePhone(phone) {
  const digits = (phone || "").replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export default function ContactPage() {
  // inject fonts once (Great Vibes + Raleway)
  useEffect(() => {
    if (!document.getElementById("font-raleway")) {
      const link = document.createElement("link");
      link.id = "font-raleway";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Raleway:wght@300;400;500;600;700&display=swap";
      document.head.appendChild(link);
    }
    if (!document.getElementById("font-greatvibes")) {
      const link2 = document.createElement("link");
      link2.id = "font-greatvibes";
      link2.rel = "stylesheet";
      link2.href = "https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap";
      document.head.appendChild(link2);
    }
  }, []);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    requests: "",
    subscribe: false,
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  }

  function validate() {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required";
    if (!form.email.trim() || !smallValidateEmail(form.email)) err.email = "Enter a valid email";
    if (!form.phone.trim() || !smallValidatePhone(form.phone)) err.phone = "Enter a valid phone";
    if (!form.date) err.date = "Choose a date";
    // combine date & time to check not in past (allow some minutes buffer)
    if (form.date) {
      const datetime = form.date + " " + (form.time || "00:00");
      const selected = new Date(datetime);
      if (isNaN(selected.getTime())) {
        err.date = "Invalid date/time";
      } else if (selected < new Date(Date.now() - 1000 * 60 * 15)) {
        err.date = "Choose a future date/time";
      }
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    try {
      const raw = localStorage.getItem(RESERVATION_STORE);
      const existing = raw ? JSON.parse(raw) : [];
      const payload = {
        id: `res_${Date.now()}`,
        createdAt: new Date().toISOString(),
        ...form,
      };
      existing.unshift(payload);
      localStorage.setItem(RESERVATION_STORE, JSON.stringify(existing));
      toast.success("Reservation saved — we will confirm shortly!");
      // clear most fields but keep guests & subscribe preference
      setForm({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: form.guests || 2,
        requests: "",
        subscribe: form.subscribe,
      });
      setErrors({});
    } catch (err) {
      console.error(err);
      toast.error("Could not save reservation locally.");
    }
  }

  function onReset() {
    setForm({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: 2,
      requests: "",
      subscribe: false,
    });
    setErrors({});
  }

  return (
    <main
      className="min-h-screen py-16 flex items-start justify-center bg-gray-50"
      style={{ fontFamily: "'Raleway', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial" }}
    >
      <ToastContainer position="top-right" autoClose={2200} />
      <div className="w-full max-w-3xl px-6">
        <div className="text-center mb-6">
          <h1
            className="text-5xl md:text-6xl text-amber-400 pt-25"
            style={{ fontFamily: "'Great Vibes', cursive", lineHeight: 0.9 }}
          >
            Table Reservation
          </h1>
          <p className="mt-2 text-gray-600">Choose a date & time — we'll hold the table once confirmed.</p>
        </div>

        <section className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
          <form onSubmit={onSubmit} noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700">Full name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  className={`mt-1 w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-amber-200 outline-none ${errors.name ? "border-red-300" : "border-gray-200"}`}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "err-name" : undefined}
                />
                {errors.name && <div id="err-name" className="text-xs text-red-500 mt-1">{errors.name}</div>}
              </div>

              <div>
                <label className="block text-sm text-gray-700">Email</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`mt-1 w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-amber-200 outline-none ${errors.email ? "border-red-300" : "border-gray-200"}`}
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "err-email" : undefined}
                />
                {errors.email && <div id="err-email" className="text-xs text-red-500 mt-1">{errors.email}</div>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-sm text-gray-700">Phone</label>
                <input
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  className={`mt-1 w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-amber-200 outline-none ${errors.phone ? "border-red-300" : "border-gray-200"}`}
                  placeholder="+91 98765 43210"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "err-phone" : undefined}
                />
                {errors.phone && <div id="err-phone" className="text-xs text-red-500 mt-1">{errors.phone}</div>}
              </div>

              <div>
                <label className="block text-sm text-gray-700">Date</label>
                <input
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                  className={`mt-1 w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-amber-200 outline-none ${errors.date ? "border-red-300" : "border-gray-200"}`}
                  min={new Date().toISOString().slice(0, 10)}
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? "err-date" : undefined}
                />
                {errors.date && <div id="err-date" className="text-xs text-red-500 mt-1">{errors.date}</div>}
              </div>

              <div>
                <label className="block text-sm text-gray-700">Time</label>
                <input
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-amber-200 outline-none border-gray-200"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              <div>
                <label className="block text-sm text-gray-700">Guests</label>
                <select
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-amber-200 outline-none border-gray-200"
                >
                  {Array.from({ length: 12 }).map((_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1} person{i > 0 ? "s" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700">Special requests (optional)</label>
                <input
                  name="requests"
                  value={form.requests}
                  onChange={handleChange}
                  className="mt-1 w-full rounded-md border px-3 py-2 focus:ring-2 focus:ring-amber-200 outline-none border-gray-200"
                  placeholder="Dietary needs, seating preference, celebration notes..."
                />
              </div>
            </div>

            <div className="flex items-center gap-4 mt-4">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  name="subscribe"
                  checked={form.subscribe}
                  onChange={handleChange}
                  type="checkbox"
                  className="accent-amber-400"
                />
                Subscribe to updates & offers
              </label>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-3 mt-6">
              <Button label="Reserve Table" color="#facc15" onClick={onSubmit} />
              <Button label="Reset" color="#6b7280" onClick={onReset} />
              <Link to="/" className="ml-auto">
                <button type="button" className="text-sm text-gray-600 hover:underline">Back to home</button>
              </Link>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
