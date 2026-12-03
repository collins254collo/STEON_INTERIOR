"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "254712345678"
).replace(/\D/g, "");

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "Call Us",
    note: "Mon-Fri, 8am to 5pm",
    label: "+254 725 887343",
    href: "tel:+254725887343",
  },
  {
    icon: Mail,
    title: "Email Us",
    note: "We reply within 24 hours",
    label: "hello@steoninteriordesign.com",
    href: "mailto:hello@steoninteriordesign.com",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    note: "Come say hello at our studio",
    label: "Nairobi, Kenya",
    href: null,
  },
];

const HOURS = [
  { day: "Monday - Friday", time: "8:00 AM - 5:00 PM" },
  { day: "Saturday", time: "9:00 AM - 2:00 PM" },
  { day: "Sunday", time: "Closed" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.message.trim()) {
      setError("Please enter your name and a message.");
      return;
    }

    if (!/^\d{11,15}$/.test(WHATSAPP_NUMBER)) {
      console.error(
        `[Contact] Invalid WhatsApp number "${WHATSAPP_NUMBER}". Set NEXT_PUBLIC_WHATSAPP_NUMBER (digits only, e.g. 254712345678).`
      );
      setError("Messaging isn't set up correctly yet. Please call or email us.");
      return;
    }

    const text =
      `Hello! My name is ${form.name.trim()}.` +
      (form.phone.trim() ? `\nPhone: ${form.phone.trim()}` : "") +
      `\n\n${form.message.trim()}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    if (!win) window.location.href = url; // popup blocked
  };

  const inputClass =
    "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent";

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-amber-600 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-3">Get in Touch</h1>
          <p className="text-lg max-w-xl mx-auto">
            Have a question or want to start your interior project? We'd love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12 space-y-8">
        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONTACT_CARDS.map(({ icon: Icon, title, note, label, href }) => (
            <div key={title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{title}</h3>
              <p className="text-sm text-gray-600 mb-3">{note}</p>
              {href ? (
                <a
                  href={href}
                  className="font-semibold text-amber-600 hover:text-amber-700 break-words"
                >
                  {label}
                </a>
              ) : (
                <address className="font-semibold text-amber-600 not-italic">{label}</address>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">Send us a Message</h2>
            <p className="text-sm text-gray-600 mb-6">
              This opens WhatsApp with your message ready to send.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-1">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Nancy Waithira"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-1">
                  Phone (optional)
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+254 7XX XXX XXX"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-1">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                  placeholder="Tell us about your project..."
                />
              </div>

              {error && (
                <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition cursor-pointer"
              >
                <Send className="h-5 w-5" />
                Send Message
              </button>
            </form>
          </div>

          {/* Hours */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 self-start">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="h-6 w-6 text-amber-600" />
              <h2 className="text-2xl font-bold text-gray-900">Studio Hours</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {HOURS.map(({ day, time }) => (
                <div key={day} className="flex justify-between py-3">
                  <span className="font-semibold text-gray-900">{day}</span>
                  <span className={time === "Closed" ? "text-red-600" : "text-gray-700"}>
                    {time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}