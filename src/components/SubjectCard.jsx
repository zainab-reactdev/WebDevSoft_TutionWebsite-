import React from "react";

export default function SubjectCard({ item }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transform transition card-hover h-full flex flex-col">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-lg text-black text-center">
             {item.title}
         </h3>
          <div className="mt-2 text-sm text-slate-600">{item.desc}</div>
        </div>
      </div>

      <div className="mt-4 text-xs text-slate-500">{item.range}</div>

      <div className="mt-auto pt-4 flex items-center justify-between">
        <div className="text-xs text-slate-400">Updated curriculum</div>

        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full border border-slate-200 hover:bg-[#FFEAF0] focus:outline-none"
          aria-label={`Learn more about ${item.title}`}
          onClick={() => {
            const el = document.activeElement;
            el && el.blur && el.blur();
          }}
        >
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M5 12h14" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M12 5l7 7-7 7" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
          Learn more
        </button>
      </div>
    </div>
  );
}
