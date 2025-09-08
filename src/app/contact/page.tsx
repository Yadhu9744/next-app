"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-sky-50 to-emerald-50">
    
      <section className="max-w-6xl mx-auto px-6 pt-16 pb-8 text-center">
        <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
          Get in touch
        </span>
        <h1 className="mt-4 text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600">
          We’d love to hear from you
        </h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Questions, feedback, or partnership ideas? SnapBuys team is just a
          message away.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid gap-8 lg:grid-cols-3">
       
        <div className="space-y-4">
          <div className="rounded-2xl bg-white p-5 shadow-md border border-indigo-100">
            <div className="text-2xl"></div>
            <h3 className="mt-1 font-semibold text-indigo-700">Call Us</h3>
            <p className="text-sm text-gray-600">+91 98765 43210</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md border border-sky-100">
            <div className="text-2xl"></div>
            <h3 className="mt-1 font-semibold text-sky-700">Email</h3>
            <p className="text-sm text-gray-600">support@SnapBuy.in</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-md border border-emerald-100">
            <div className="text-2xl"></div>
            <h3 className="mt-1 font-semibold text-emerald-700">Location</h3>
            <p className="text-sm text-gray-600">Kannur, Kerala, India</p>
          </div>

         
          <div className="rounded-2xl bg-white p-5 shadow-md border border-violet-100">
            <h3 className="font-semibold text-violet-700">Follow SnapBuy</h3>
            <div className="mt-3 flex gap-3 text-sm">
              <a className="px-3 py-1 rounded-full bg-violet-100 text-violet-700 hover:bg-violet-200 transition" href="#">
                Instagram
              </a>
              <a className="px-3 py-1 rounded-full bg-fuchsia-100 text-fuchsia-700 hover:bg-fuchsia-200 transition" href="#">
                Facebook
              </a>
              <a className="px-3 py-1 rounded-full bg-sky-100 text-sky-700 hover:bg-sky-200 transition" href="#">
                Twitter
              </a>
            </div>
          </div>
        </div>

       
        <div className="lg:col-span-2 grid gap-8">
         
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white p-6 shadow-lg border border-indigo-100"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                required
                placeholder="How can we help?"
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
              />
            </div>

            <button
              type="submit"
              className="mt-5 w-full sm:w-auto rounded-xl px-6 py-3 font-semibold text-white bg-gradient-to-r from-indigo-600 via-sky-600 to-emerald-600 shadow hover:shadow-lg transition"
            >
              Send Message
            </button>

            {sent && (
              <p className="mt-3 text-sm text-emerald-700">
               Thanks! Your message has been sent.
              </p>
            )}
          </form>

         
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-indigo-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.202589870042!2d75.3609620746809!3d11.87447753876342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba435a5b8e8a7b1%3A0x9b1a7e4f0b3b3b1f!2sKannur%20University!5e0!3m2!1sen!2sin!4v1686732968752!5m2!1sen!2sin"
                width="100%"
                height="280"
                loading="lazy"
                className="border-0"
              />
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-lg border border-emerald-100">
              <h3 className="font-semibold text-emerald-700">FAQ</h3>
              <div className="mt-3 space-y-3">
                <details className="group rounded-lg border border-gray-200 p-3">
                  <summary className="cursor-pointer font-medium text-gray-800 group-open:text-emerald-700">
                    How long does delivery take?
                  </summary>
                  <p className="mt-2 text-sm text-gray-600">
                    Usually 24–72 hours in major cities and 3–5 days elsewhere.
                  </p>
                </details>
                <details className="group rounded-lg border border-gray-200 p-3">
                  <summary className="cursor-pointer font-medium text-gray-800 group-open:text-emerald-700">
                    What is your return policy?
                  </summary>
                  <p className="mt-2 text-sm text-gray-600">
                    Easy 7-day return window on eligible products—no questions asked.
                  </p>
                </details>
                <details className="group rounded-lg border border-gray-200 p-3">
                  <summary className="cursor-pointer font-medium text-gray-800 group-open:text-emerald-700">
                    Do you offer support?
                  </summary>
                  <p className="mt-2 text-sm text-gray-600">
                    Yes, 7 days a week via email, phone, and chat.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
