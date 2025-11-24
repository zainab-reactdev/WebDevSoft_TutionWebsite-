import React from "react";

export default function Hero({ onCTAClick }) {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* left */}
        <div>
          <h1 className="text-4xl md:text-4xl font-extrabold leading-tight">
            Learn better, faster, with expert tutors.
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Personalized lessons for Nursery to Class 12. Flexible schedules, verified tutors,
            and exam-focused practice that builds confidence.
          </p>

          <div className="mt-6 flex gap-3">
            <button onClick={() => onCTAClick("subjects")} className="btn-primary px-5 py-2 rounded-2xl font-medium">Categories</button>
            <button onClick={() => onCTAClick("contact")} className="px-5 py-2 rounded-2xl border border-slate-200">Contact</button>
          </div>

        <div className="mt-8 grid grid-cols-3 gap-3">
          </div>
        </div>

          
        {/* right image */}
        <div className="rounded-xl overflow-hidden shadow-lg">
          <img
            src="https://media.istockphoto.com/id/2160438108/photo/teacher-checking-pupil-notebooks.jpg?s=612x612&w=0&k=20&c=AX3cJUAbRryEKXIcq9g9VyvEdov8N7jqkAyxYN7YKms="
            alt="tutor teaching students"
            className="w-full h-80 object-cover"
          />
        </div>
      </div>
    </section>
  );
}

