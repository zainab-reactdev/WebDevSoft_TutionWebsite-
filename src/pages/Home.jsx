import React from "react";
import Hero from "../components/Hero";
import StatCard from "../components/StatCard";

export default function Home({ onNavigate }) {
  return (
    <div>
      <Hero onCTAClick={onNavigate} />
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard variant="students" number="7k+" label="Students" />
          <StatCard variant="subjects" number="50+" label="Subjects" />
          <StatCard variant="teachers" number="330+" label="Teachers" />
        </div>

        {/* ⭐ Updated Section Below */}
        <div className="mt-10 bg-white p-6 rounded-lg shadow-sm">
          <h2 className="text-2xl font-semibold text-center text-[#E11D48]">
            Why choose KnowledgeHub?
          </h2>

          <p className="mt-4 text-slate-700 leading-relaxed">
            At KnowledgeHub, we focus on delivering high quality learning through verified and friendly tutors who create personalized study plans for every student. 
            Whether you prefer online sessions or at home tutoring, our flexible teaching modes ensure you receive the guidance you need.
          </p>
        </div>
        {/* ⭐ End Updated Section */}
        
      </section>
    </div>
  );
}
