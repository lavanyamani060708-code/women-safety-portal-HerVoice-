
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import "./style.css";

function App() {
  return (
    <BrowserRouter>
      <div className="hv-app">

        <Navbar />

        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/resources" element={<Resources />} />
          <Route
            path="/resources/:id"
            element={<ResourceDetails />}
          />
          <Route path="/contact" element={<Contact />} />

          {/* Admin Pages */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin-dashboard"
            element={<AdminDashboard />}
          />

          {/* Page Not Found */}
          <Route
            path="*"
            element={
              <div style={{ textAlign: "center", padding: "80px 20px" }}>
                <h1>404 - Page Not Found</h1>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>

        <Footer />

      </div>
    </BrowserRouter>
  );
}

export default App;
