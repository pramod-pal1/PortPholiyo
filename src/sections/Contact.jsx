import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import resumeFile from "../data/ResumefullStackDev.pdf";

function Contact({ isDark }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!publicKey) {
      setStatus({
        type: "error",
        message: "Missing VITE_EMAILJS_PUBLIC_KEY in .env file.",
      });
      return;
    }

    try {
      setIsSending(true);
      setStatus({ type: "", message: "" });

      await emailjs.send(
        "service_s40wt5s",
        "template_r4da77b",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: "pramodpal0307@gmail.com",
        },
        publicKey
      );

      setStatus({
        type: "success",
        message: "Message sent successfully.",
      });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        message: "Failed to send message. Please check EmailJS setup.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20">
      <div
        className={`mx-auto w-full max-w-7xl rounded-3xl border p-8 transition-colors duration-300 ${
          isDark
            ? "border-slate-700 bg-slate-800 text-lightText"
            : "border-slate-200 bg-white text-darkCard"
        }`}
      >
        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="w-full lg:w-5/12">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                isDark
                  ? "border-emerald-400/60 bg-emerald-500/10 text-emerald-300"
                  : "border-emerald-300 bg-emerald-50 text-emerald-700"
              }`}
            >
              Availability: Open to Work
            </span>

            <h2 className="mt-4 text-3xl font-bold">Contact Me</h2>
            <p
              className={`mt-4 leading-8 ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              I am actively seeking opportunities in Full Stack Development and
              open to collaborations, internships, and real-world projects. If
              you value scalable architecture, clean code, and
              performance-driven development, feel free to reach out.
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <p>
                <span className="font-semibold">Email:</span>{" "}
                <a
                  href="mailto:pramodpal0307@gmail.com"
                  className="underline underline-offset-4"
                >
                  pramodpal0307@gmail.com
                </a>
              </p>
              <p>
                <span className="font-semibold">Phone:</span>{" "}
                <a href="tel:+919820524610" className="underline underline-offset-4">
                  +91 9820524610
                </a>
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={resumeFile}
                download="Pramod-Pal-Resume.pdf"
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  isDark
                    ? "bg-lightText text-darkCard hover:bg-slate-200"
                    : "bg-darkCard text-lightText hover:bg-slate-700"
                }`}
              >
                Download Resume
              </a>
              <a
                href="https://www.linkedin.com/in/pramod-pal-b84aa830b"
                target="_blank"
                rel="noreferrer"
                className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                  isDark
                    ? "border-slate-500 hover:bg-slate-700"
                    : "border-slate-300 hover:bg-slate-100"
                }`}
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/pramod-pal1"
                target="_blank"
                rel="noreferrer"
                className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                  isDark
                    ? "border-slate-500 hover:bg-slate-700"
                    : "border-slate-300 hover:bg-slate-100"
                }`}
              >
                GitHub
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4 lg:w-7/12">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-semibold">
                Name
              </label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className={`w-full rounded-xl border px-4 py-3 outline-none transition ${
                  isDark
                    ? "border-slate-600 bg-slate-900 text-lightText focus:border-yellow-400"
                    : "border-slate-300 bg-white text-darkCard focus:border-darkCard"
                }`}
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className={`w-full rounded-xl border px-4 py-3 outline-none transition ${
                  isDark
                    ? "border-slate-600 bg-slate-900 text-lightText focus:border-yellow-400"
                    : "border-slate-300 bg-white text-darkCard focus:border-darkCard"
                }`}
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={form.message}
                onChange={handleChange}
                required
                className={`w-full rounded-xl border px-4 py-3 outline-none transition ${
                  isDark
                    ? "border-slate-600 bg-slate-900 text-lightText focus:border-yellow-400"
                    : "border-slate-300 bg-white text-darkCard focus:border-darkCard"
                }`}
                placeholder="Write your message..."
              />
            </div>

            <button
              type="submit"
              disabled={isSending}
              className="rounded-xl bg-yellow-400 px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSending ? "Sending..." : "Send Message"}
            </button>

            {status.message && (
              <p
                className={`text-sm font-semibold ${
                  status.type === "success"
                    ? isDark
                      ? "text-emerald-300"
                      : "text-emerald-700"
                    : isDark
                    ? "text-rose-300"
                    : "text-rose-700"
                }`}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
