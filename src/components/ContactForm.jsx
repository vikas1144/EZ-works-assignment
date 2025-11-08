import React, { useState } from "react";

export default function ContactForm(){
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState({ msg: "", type: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const { name, email, phone, message } = form;
    if (!name || !email || !phone || !message) return "Please fill all fields";
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Enter a valid email";
    if (!/^\d{7,15}$/.test(phone)) return "Enter a valid phone (7-15 digits)";
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ msg: "", type: "" });
    const err = validate();
    if (err) { setStatus({ msg: err, type: "error" }); return; }

    setLoading(true);
    try {
      const res = await fetch("https://vernanbackend.ezlab.in/api/contact-us/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        const data = await res.json();
        console.log("API response:", data);
        setStatus({ msg: "Form Submitted", type: "success" });
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        // get error message if provided
        let errTxt = `Submission failed (${res.status})`;
        try { const j = await res.json(); if (j?.message) errTxt = j.message; } catch (parseErr) { console.warn('Failed to parse error response', parseErr); }
        setStatus({ msg: errTxt, type: "error" });
      }
    } catch (err) {
      console.error(err);
      setStatus({ msg: "Network error. Try again.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 container mx-auto px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-xl">
        <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">Contact Us</h2>
        <p className="text-gray-600 mb-8">Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input 
                id="name"
                name="name" 
                value={form.name} 
                onChange={handleChange} 
                placeholder="John Doe" 
                className="p-3 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" 
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input 
                id="email"
                name="email" 
                value={form.email} 
                onChange={handleChange} 
                placeholder="john@example.com" 
                className="p-3 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone</label>
            <input 
              id="phone"
              name="phone" 
              value={form.phone} 
              onChange={handleChange} 
              placeholder="+1 (555) 000-0000" 
              className="p-3 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow" 
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
            <textarea 
              id="message"
              name="message" 
              value={form.message} 
              onChange={handleChange} 
              rows="5" 
              placeholder="Your message here..." 
              className="p-3 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow resize-none" 
            />
          </div>
          <div className="flex items-center gap-4">
            <button 
              type="submit" 
              disabled={loading} 
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transform hover:-translate-y-0.5 transition-all duration-200 font-semibold disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-blue-200"
            >
              {loading ? "Sending..." : "Submit Message"}
            </button>
            <button 
              type="button" 
              onClick={() => setForm({ name: "", email: "", phone: "", message: "" })} 
              className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
            >
              Reset
            </button>
          </div>

          {status.msg && (
            <div className={`mt-4 p-4 rounded-lg ${
              status.type === "success" 
                ? "bg-green-50 text-green-700 border border-green-200" 
                : "bg-red-50 text-red-700 border border-red-200"
            }`}>
              <p className="flex items-center gap-2">
                {status.type === "success" ? "✓" : "!"} {status.msg}
              </p>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
