import React from "react";

export default function Toast({ open, text }) {
  return (
    <div
      aria-live="polite"
      aria-hidden={!open}
      className={`fixed right-4 bottom-6 z-50 transition-transform transform ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0 pointer-events-none"}`}
    >
      <div className="bg-white border px-4 py-3 rounded-lg shadow-lg flex items-center gap-3">
        <div className="w-2 h-8 rounded" style={{ background: "#E11D48" }} />
        <div className="text-sm">{text}</div>
      </div>
    </div>
  );
}
