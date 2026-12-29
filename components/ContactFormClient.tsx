"use client";

import { useState, type FormEvent } from "react";

export default function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Customer Care");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#eef8ee] border border-[#b9e1b8] rounded-xl p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-[#259821] text-white flex items-center justify-center mx-auto mb-3">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[#187115] mb-2">
          Thank you for reaching out!
        </h3>
        <p className="text-sm text-[#4e4f50] mb-5">
          Your {topic.toLowerCase()} enquiry has been recorded. Our team will
          get back to you shortly at <span className="font-semibold">{email}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
            setSubmitted(false);
          }}
          className="px-5 py-2 rounded-full bg-[#259821] text-white text-sm font-semibold hover:bg-[#187115] cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#4e4f50] uppercase mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#259821] focus:outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#4e4f50] uppercase mb-1">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#259821] focus:outline-none text-sm"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#4e4f50] uppercase mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9XXXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#259821] focus:outline-none text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#4e4f50] uppercase mb-1">
            Enquiry Type
          </label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#259821] focus:outline-none text-sm bg-white"
          >
            <option>Customer Care</option>
            <option>Become a Distributor</option>
            <option>Heritage Parlour Franchise</option>
            <option>Business Enquiry</option>
            <option>Exports</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#4e4f50] uppercase mb-1">
          Message *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you?"
          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 focus:border-[#259821] focus:outline-none text-sm resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#259821] hover:bg-[#187115] text-white font-semibold text-sm transition-colors cursor-pointer"
      >
        Submit Enquiry
      </button>
    </form>
  );
}
