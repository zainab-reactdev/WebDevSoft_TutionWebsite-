import React, { useState } from "react";

export default function Contact({ showToast }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  function submit(e) {
    e.preventDefault();
    if (!form.name || !/^\S+@\S+\.\S+$/.test(form.email) || !form.message) {
      showToast("Please fill required fields correctly.");
      return;
    }
    showToast("Thank you! We received your enquiry");
    setForm({ name: "", email: "", phone: "", message: "" });
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-3xl  text-[#E11D48] font-semibold">Contact Us</h2>
      <p className="mt-2 text-slate-600">Email, call, or send an enquiry we will respond promptly.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="font-semibold">Contact Info</div>
          <div className="mt-2 text-sm text-slate-600">
            Email: hello@knowledgehub.example<br/>
            Phone: +92 300 1234567<br/>
            Address: 12 Tuition Lane, City
          </div>
          <div className="mt-6">
            <img alt="map placeholder" src="https://media.wired.com/photos/59269cd37034dc5f91bec0f1/3:2/w_2560%2Cc_limit/GoogleMapTA.jpg" className="w-full rounded" />
          </div>
        </div>

        <form onSubmit={submit} className="bg-white p-6 rounded-lg shadow-sm">
          <label className="block">
            <div className="text-sm font-medium">Name *</div>
            <input name="name" value={form.name} onChange={change} className="mt-2 block w-full rounded-md border px-3 py-2" />
          </label>

          <label className="block mt-4">
            <div className="text-sm font-medium">Email *</div>
            <input name="email" value={form.email} onChange={change} type="email" className="mt-2 block w-full rounded-md border px-3 py-2" />
          </label>

          <label className="block mt-4">
            <div className="text-sm font-medium">Phone</div>
            <input name="phone" value={form.phone} onChange={change} className="mt-2 block w-full rounded-md border px-3 py-2" />
          </label>

          <label className="block mt-4">
            <div className="text-sm font-medium">Message *</div>
            <textarea name="message" value={form.message} onChange={change} rows="4" className="mt-2 block w-full rounded-md border px-3 py-2" />
          </label>

          <div className="mt-4 flex items-center gap-3">
            <button type="submit" className="btn-primary px-4 py-2 rounded-2xl">Send Message</button>
            <button type="button" onClick={()=>setForm({name:"",email:"",phone:"",message:""})} className="text-sm text-slate-500">Reset</button>
          </div>
        </form>
      </div>
    </section>
  );
}
