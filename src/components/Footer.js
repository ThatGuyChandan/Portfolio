import React, { useState } from "react";
import { Mail, MapPin, Copy, Check, Send } from "lucide-react";
import { FiGithub, FiLinkedin, FiCode } from "react-icons/fi";

const EMAIL = "contact.chandanthakur@gmail.com";

const Footer = () => {
  const surfaceDark = true;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const subject = `Portfolio Contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const mailtoLink = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className={`border-t transition-colors ${
        surfaceDark
          ? "bg-slate-950 text-white border-slate-800/80"
          : "bg-white text-gray-900 border-gray-200"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column - Contact Info */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="text-base font-bold tracking-widest uppercase text-blue-500">
                Contact
              </h2>
              <h1 className="text-3xl sm:text-5xl font-extrabold mt-2">
                Get in Touch
              </h1>
              <p
                className={`mt-4 text-base sm:text-lg leading-relaxed max-w-lg ${
                  surfaceDark ? "text-slate-300" : "text-gray-600"
                }`}
              >
                Have a question, project idea, or opportunity? Drop a message
                below or reach out directly—I'll get back to you soon.
              </p>
            </div>

            {/* Availability Pill */}
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-mono font-medium ${
                surfaceDark
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : "border-emerald-200 bg-emerald-50 text-emerald-700"
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to opportunities &amp; collaborations
            </div>

            {/* Direct Info Cards */}
            <div className="space-y-3 pt-2">
              <div
                className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 ${
                  surfaceDark
                    ? "bg-slate-900/75 border-slate-800"
                    : "bg-white border-gray-200 shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      surfaceDark ? "bg-slate-800 text-cyan-400" : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    <Mail className="w-4 h-4" />
                  </div>
                  <a
                    href={`mailto:${EMAIL}`}
                    className={`text-xs sm:text-sm font-mono truncate hover:text-cyan-400 transition-colors ${
                      surfaceDark ? "text-slate-200" : "text-gray-800"
                    }`}
                  >
                    {EMAIL}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-mono font-medium transition-colors ${
                    copied
                      ? surfaceDark
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "bg-emerald-50 text-emerald-700"
                      : surfaceDark
                        ? "bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              <div
                className={`flex items-center gap-3 rounded-xl border p-3.5 ${
                  surfaceDark
                    ? "bg-slate-900/75 border-slate-800"
                    : "bg-white border-gray-200 shadow-sm"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                    surfaceDark ? "bg-slate-800 text-cyan-400" : "bg-blue-50 text-blue-600"
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                </div>
                <span
                  className={`text-xs sm:text-sm font-mono ${
                    surfaceDark ? "text-slate-200" : "text-gray-800"
                  }`}
                >
                  Shimla, India
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form Card */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className={`rounded-2xl border p-6 sm:p-8 space-y-4 shadow-xl ${
                surfaceDark
                  ? "bg-slate-900/75 border-slate-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                    surfaceDark ? "text-slate-400" : "text-gray-600"
                  }`}
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  placeholder="John Doe"
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-colors ${
                    surfaceDark
                      ? "bg-slate-950/70 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-400"
                      : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                    surfaceDark ? "text-slate-400" : "text-gray-600"
                  }`}
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  placeholder="john@example.com"
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-colors ${
                    surfaceDark
                      ? "bg-slate-950/70 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-400"
                      : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                  }`}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className={`block text-xs font-mono uppercase tracking-wider mb-1.5 ${
                    surfaceDark ? "text-slate-400" : "text-gray-600"
                  }`}
                >
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  placeholder="Type your message here..."
                  rows="4"
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-colors ${
                    surfaceDark
                      ? "bg-slate-950/70 border-slate-700 text-white placeholder-slate-500 focus:border-cyan-400"
                      : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:border-blue-500"
                  }`}
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 text-sm shadow-lg shadow-blue-500/25 transition-colors"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Socials & Copyright */}
        <div
          className={`mt-14 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
            surfaceDark ? "border-slate-800/80" : "border-gray-200"
          }`}
        >
          <p
            className={`text-xs sm:text-sm font-mono ${
              surfaceDark ? "text-slate-400" : "text-gray-500"
            }`}
          >
            &copy; {currentYear} Chandan Thakur. Built with React &amp; Vite.
          </p>

          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/ThatGuyChandan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="group p-3 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
            >
              <FiGithub className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://www.linkedin.com/in/chandan-thakur-969703250/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="group p-3 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
            >
              <FiLinkedin className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://leetcode.com/u/user5092N/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="group p-3 rounded-full border border-white/20 hover:bg-white/10 transition-all duration-300"
            >
              <FiCode className="w-6 h-6 text-white" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
