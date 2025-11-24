import React, { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer({ setPage, showToast }) {
  const [email, setEmail] = useState("");

  function submit(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      showToast("Enter a valid email");
      return;
    }
    showToast("Thanks! newsletter subscribed");
    setEmail("");
  }

  return (
      <footer className="mt-12 #f1f4f7; border-t">
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* LEFT: Logo + tagline */}
        <div className="flex items-start gap-4">
          <div
            className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white font-extrabold"
            style={{ background: "#E11D48" }}
            aria-hidden="true"
          >
            KH
          </div>

          <div>
            <div className="text-lg font-semibold">KnowledgeHub</div>
            <div className="text-sm text-slate-600 mt-1">Home Provider Tuition</div>
            <div className="text-xs text-slate-500 mt-3">
            </div>
          </div>
        </div>

        {/* CENTER: Quick Links */}
        <div className="flex flex-col items-center">
          <div className="font-semibold mb-3">Links</div>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setPage("home")}
              className="text-sm text-slate-700 hover:underline focus:outline-none"
              aria-label="Go to Home"
            >
              Home
            </button>

            <button
              onClick={() => setPage("about")}
              className="text-sm text-slate-700 hover:underline focus:outline-none"
              aria-label="Go to About"
            >
              About
            </button>

            <button
              onClick={() => setPage("subjects")}
              className="text-sm text-slate-700 hover:underline focus:outline-none"
              aria-label="Go to Categories"
            >
              Categories
            </button>

            <button
              onClick={() => setPage("contact")}
              className="text-sm text-slate-700 hover:underline focus:outline-none"
              aria-label="Go to Contact"
            >
              Contact
            </button>
          </div>
        </div>

        {/* RIGHT: Newsletter + Socials */}
        <div className="flex flex-col items-end">
          <form onSubmit={submit} className="flex items-center gap-2 w-full md:w-auto">
            <label htmlFor="footer-email" className="sr-only">Newsletter email</label>
            <input
              id="footer-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              aria-label="Your email for newsletter"
              className="px-3 py-2 rounded-md border w-full md:w-56 focus:ring-1 focus:ring-[#E11D48] focus:outline-none"
            />
            <button
              type="submit"
              className="btn-primary px-4 py-2 rounded-2xl"
              aria-label="Subscribe to newsletter"
            >
              Subscribe
            </button>
          </form>

          <div className="mt-4 flex items-center gap-3">
            <a
              href="#facebook"
              onClick={(e) => e.preventDefault()}
              aria-label="Facebook"
              className="p-2 rounded-md hover:bg-slate-100 text-slate-700"
              title="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="#twitter"
              onClick={(e) => e.preventDefault()}
              aria-label="Twitter"
              className="p-2 rounded-md hover:bg-slate-100 text-slate-700"
              title="Twitter"
            >
              <FaTwitter />
            </a>

            <a
              href="#instagram"
              onClick={(e) => e.preventDefault()}
              aria-label="Instagram"
              className="p-2 rounded-md hover:bg-slate-100 text-slate-700"
              title="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-300 pt-3">
        <div className="max-w-5xl mx-auto px-6 pb-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} KnowledgeHub — All rights reserved
        </div>
      </div>
    </footer>
  );
}
