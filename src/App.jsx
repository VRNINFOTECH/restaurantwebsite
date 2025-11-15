import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navabr";
import Footer from "./components/Footer/Footer";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Menu from "./Pages/Menu";
import CartPage from "./Pages/Cart";
import Stories from "./Pages/Stories";
import Contact from "./Pages/Contact";
import "./App.css";

function App() {
  const location = useLocation();

  // Optional: if you want to give slightly different spacing for pages
  // const pagePadding = {
  //   "/": "pt-24", // smaller padding for homepage hero
  //   "/menu": "pt-28",
  //   "/about": "pt-28",
  //   "/stories": "pt-28",
  //   "/contact": "pt-28",
  //   "/cart": "pt-28",
  // };

  // const paddingClass = pagePadding[location.pathname] || "pt-28";

  return (
    <>
      {/* ✅ Navbar (fixed + transparent) */}
      <Navbar />
      

      {/* ✅ Page routes wrapped in a container that includes top padding */}
      <main className={`min-h-screen bg-white  `}>
        <div >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/stories" element={<Stories />} />
          <Route path="/contact" element={<Contact />} />
          {/* add more routes as needed */}
        </Routes>
        </div>
      </main>
      

      {/* ✅ Footer (always below content) */}
      <Footer />
    </>
  );
}

export default App;
