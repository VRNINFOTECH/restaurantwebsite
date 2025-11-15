import React, { useEffect } from "react";
import "./Booking.css"; // We'll create this for parallax styles

export default function Booking() {
  useEffect(() => {
    // Optional small parallax scroll animation for smoothness
    const parallax = document.querySelector(".parallax-bg");
    const handleScroll = () => {
      const offset = window.scrollY * 0.3;
      if (parallax) parallax.style.backgroundPositionY = `${offset}px`;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative w-full min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left side: form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center px-8 lg:px-16 py-20 bg-white shadow-md relative z-10">
        <div className="relative mb-12 text-center md:text-left">
          <span
            className="absolute inset-x-0 -top-6 md:-top-10 text-6xl md:text-8xl lg:text-[120px] text-amber-200 opacity-40 font-[Great_Vibes] pointer-events-none select-none"
            style={{ lineHeight: "0.8" }}
            aria-hidden
          >
            Book a table
          </span>
          <h2 className="relative text-3xl md:text-4xl font-extrabold text-gray-900">
            Make Reservation
          </h2>
        </div>

        <form className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label htmlFor="name" className="font-semibold mb-2 text-gray-700">
              Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="email" className="font-semibold mb-2 text-gray-700">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Your Email"
              className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="phone" className="font-semibold mb-2 text-gray-700">
              Phone
            </label>
            <input
              id="phone"
              type="text"
              placeholder="Phone"
              className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="date" className="font-semibold mb-2 text-gray-700">
              Date
            </label>
            <input
              id="date"
              type="date"
              className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="time" className="font-semibold mb-2 text-gray-700">
              Time
            </label>
            <input
              id="time"
              type="time"
              placeholder="Time"
              className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="person" className="font-semibold mb-2 text-gray-700">
              Person
            </label>
            <select
              id="person"
              className="border border-gray-300 rounded-md px-4 py-2 focus:ring-2 focus:ring-amber-400 focus:outline-none"
            >
              <option value="">Person</option>
              <option>1 Person</option>
              <option>2 People</option>
              <option>3 People</option>
              <option>4+ People</option>
            </select>
          </div>

          <div className="sm:col-span-2 mt-6 flex justify-center md:justify-start">
            <button
              type="submit"
              className="bg-amber-400 text-white font-semibold px-8 py-3 rounded-md shadow hover:bg-amber-500 transition"
            >
              Make a Reservation
            </button>
          </div>
        </form>
      </div>

      {/* Right side: parallax image */}
      <div className="w-full md:w-1/2 relative overflow-hidden">
        <div
          className="parallax-bg absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1682778418768-16081e4470a1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzdGF1cmFudCUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000')",
            backgroundAttachment: "fixed",
          }}
        ></div>
        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
    </section>
  );
}
