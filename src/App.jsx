import React, { useState } from "react";
import './App.css';
import "./index.css";

import Home from "./pages/Home";
import About from "./pages/About";
import Subjects from "./pages/Subjects";
import Contact from "./pages/Contact";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

export default function App() {
  const [page, setPage] = useState("home"); // 'home' | 'about' | 'subjects' | 'contact'
  const [toast, setToast] = useState({ open: false, text: "" });

  function showToast(text) {
    setToast({ open: true, text });
    setTimeout(() => setToast({ open: false, text: "" }), 3000);
  }

  return (
    <div className="min-h-screen bg-siteAlice text-slate-900">
      <NavBar page={page} setPage={setPage} />
      <main>
        {page === "home" && <Home onNavigate={setPage} />}
        {page === "about" && <About />}
        {page === "subjects" && <Subjects />}
        {page === "contact" && <Contact showToast={showToast} />}
      </main>

      <Footer setPage={setPage} showToast={showToast} />
      <Toast open={toast.open} text={toast.text} />
    </div>
  );
}
