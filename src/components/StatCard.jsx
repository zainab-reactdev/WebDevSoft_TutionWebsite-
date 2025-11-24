import React from "react";
import { FaUserGraduate, FaBookOpen, FaChalkboardTeacher } from "react-icons/fa";

export default function StatCard({ variant = "students", number = "", label = "" }) {
  const icon = variant === "students" ? <FaUserGraduate /> : variant === "subjects" ? <FaBookOpen /> : <FaChalkboardTeacher />;

  return (
    <div className="bg-white p-5 rounded-lg flex items-center gap-4 card-hover shadow-sm">
      <div className="p-3 rounded-md" style={{ background: "#FFEAF0", color: "#E11D48" }}>{icon}</div>
      <div>
        <div className="font-bold text-lg">{number}</div>
        <div className="text-sm text-slate-600">{label}</div>
      </div>
    </div>
  );
}
