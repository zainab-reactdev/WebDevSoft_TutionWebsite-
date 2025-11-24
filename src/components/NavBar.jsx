import React, { useState } from "react";

/*
  NavBar.jsx
  - left: simple logo (text-mark)
  - right: 4 links (Home, About, Categories, Contact)
  - mobile: select + small menu toggle
*/
export default function NavBar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const links = [
    ["home", "Home"],
    ["about", "About"],
    ["subjects", "Categories"],
    ["contact", "Contact"],
  ];

  return (
      <header className="--site-bg: #f1f4f7; backdrop-blur sticky top-0 z-40 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <button onClick={() => setPage("home")} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold" style={{background:"#E11D48"}}>KH</div>
          <div className="hidden sm:block">
            <div className="font-bold">KnowledgeHub</div>
            <div className="text-xs text-slate-600">Home Provider Tuition</div>
          </div>
        </button>

        <nav className="hidden md:flex gap-3 items-center">
          {links.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setPage(key)}
              className={`px-3 py-2 rounded-md text-sm ${page === key ? "bg-[#E11D48] text-white" : "text-slate-700 hover:bg-slate-100"}`}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* mobile area */}
        <div className="md:hidden flex items-center gap-2">
          <select value={page} onChange={(e) => setPage(e.target.value)} className="border rounded px-2 py-1">
            <option value="home">Home</option>
            <option value="about">About</option>
            <option value="subjects">Categories</option>
            <option value="contact">Contact</option>
          </select>
          <button onClick={() => setOpen((s) => !s)} className="p-2 rounded-md border">
            ☰
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 py-3 flex flex-col gap-2">
            {["home","about","subjects","contact"].map((k) => (
              <button key={k} onClick={() => { setPage(k); setOpen(false); }} className={`text-left px-2 py-2 rounded ${page===k ? "bg-[#E11D48] text-white" : "hover:bg-slate-100"}`}>
                {k.charAt(0).toUpperCase() + k.slice(1)}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
