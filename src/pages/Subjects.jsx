import React from "react";
import subjects from "../data/subjects";
import SubjectCard from "../components/SubjectCard";

export default function Subjects() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      {/* Heading */}
      <h2 className="text-4xl md:text-4xl font-extrabold text-center text-[#E11D48]">
        Our Subjects & Classes
      </h2>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map((s) => (
          <div 
            key={s.id}
            className="transition-all duration-200 hover:-translate-y-1"
          >
            <SubjectCard item={s} />
          </div>
        ))}
      </div>
    </section>
  );
}
