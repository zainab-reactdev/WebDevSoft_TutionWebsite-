import React from "react";
import tutors from "../data/tutors";

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">

      {/* About KnowledgeHub Heading */}
      <h2 className="text-4xl font-bold  text-[#E11D48] text-center">About KnowledgeHub</h2>
      <p className="mt-3 text-slate-600 text-center">
        We connect students with reliable home & online tutors to build consistent progress and exam readiness.
      </p>

      {/* Info Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center">
          <div className="font-semibold text-lg mb-2">Our Vision</div>
          <div className="text-slate-600 text-sm">Confident learners who enjoy studying.</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center">
          <div className="font-semibold text-lg mb-2">Our Approach</div>
          <div className="text-slate-600 text-sm">Personal lessons, regular feedback and practice tests.</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center">
          <div className="font-semibold text-lg mb-2">What we provide</div>
          <div className="text-slate-600 text-sm">Verified tutors, demo lessons, and flexible packages.</div>
        </div>
      </div>

      {/* Tutors Section */}
      <div className="mt-12">
        <h3 className="text-3xl font-bold  text-[#E11D48] text-center">OUR BEST TUTORS</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {tutors.map((tutor) => (
            <div
              key={tutor.id}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 text-center"
            >
              {/* Name */}
              <h4 className="text-xl font-bold text-black mb-2">{tutor.name}</h4>

              {/* Experience */}
              <p className="text-sm text-slate-500 mb-2">{tutor.exp}</p>

              {/* Subjects */}
              <p className="text-sm text-slate-600 font-medium mb-2">
                {tutor.subjects.join(", ")}
              </p>

              {/* Bio */}
              <p className="text-sm text-slate-500">{tutor.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
