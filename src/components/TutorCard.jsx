import React from "react";

export default function TutorCard({ tutor }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm card-hover">
      <div className="flex gap-4 items-center">
        <img src={tutor.avatar} alt={tutor.name} className="w-16 h-16 rounded-full object-cover" />
        <div>
          <div className="font-semibold">{tutor.name}</div>
          <div className="text-xs text-slate-500">Experience: {tutor.exp}</div>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-600">{tutor.bio}</p>
      <div className="mt-3 text-xs text-slate-500">Subjects: {tutor.subjects.join(", ")}</div>
    </div>
  );
}
