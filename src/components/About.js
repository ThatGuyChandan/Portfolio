import React, { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";
import { FaFileAlt, FaBlog } from "react-icons/fa";
import { Terminal, Compass, Zap, Layers } from "lucide-react";

const WHOAMI_JSON = `{
  "mindset": "explore-everything",
  "superpower": "picking up new tech fast",
  "currently": "building, breaking & shipping",
  "locked_to_one_stack": false
}`;

const TRAITS = [
  {
    icon: Compass,
    title: "Stack-Agnostic Explorer",
    desc: "Deep enough to ship production code, curious enough to dive into any new domain fast.",
  },
  {
    icon: Zap,
    title: "Plugged Into What's Next",
    desc: "Always testing modern tools, AI workflows, and faster ways to turn ideas into real products.",
  },
  {
    icon: Layers,
    title: "End-to-End Builder",
    desc: "Comfortable jumping between clean UI, backend logic, systems, and cloud deployment.",
  },
];

const About = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [viewMode, setViewMode] = useState("profile");

  return (
    <section
      id="about"
      className={`relative py-16 sm:py-20 px-4 sm:px-6 min-h-screen flex items-center justify-center ${
        isDark ? "bg-slate-950 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Section Heading */}
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-base font-bold tracking-widest uppercase text-blue-500">
            About
          </h2>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold mt-2">
            Always Building, Always Exploring
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column - Authentic Explorer Bio */}
          <div className="lg:col-span-7 space-y-5">
            <p
              className={`text-base sm:text-lg lg:text-xl leading-relaxed ${
                isDark ? "text-slate-200" : "text-gray-700"
              }`}
            >
              I'm a builder who loves figuring out how things actually work whether
              that's crafting slick, responsive interfaces, wiring up backend
              systems, or experimenting with whatever new tech just dropped.
            </p>
            <p
              className={`text-base sm:text-lg lg:text-xl leading-relaxed ${
                isDark ? "text-slate-400" : "text-gray-600"
              }`}
            >
              I don't like putting myself in a single box. From low-level
              internals and cloud tooling to modern AI and web frameworks, I
              pick up new stacks fast, ship real projects, and stay plugged into
              where tech is heading next.
            </p>

            {/* Quick Mindset Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Curious by Default", "Fast Learner", "Adaptable Stack", "Ship & Iterate"].map(
                (tag) => (
                  <span
                    key={tag}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-mono font-medium ${
                      isDark
                        ? "border-slate-800 bg-slate-900/90 text-cyan-300"
                        : "border-blue-100 bg-white text-blue-700 shadow-sm"
                    }`}
                  >
                    # {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right Column - Interactive Terminal / Profile Card */}
          <div className="lg:col-span-5">
            <div
              className={`rounded-2xl border overflow-hidden shadow-xl ${
                isDark
                  ? "bg-slate-900/80 border-slate-800"
                  : "bg-white border-gray-200"
              }`}
            >
              {/* Terminal-style Top Bar */}
              <div
                className={`flex items-center justify-between px-4 py-3 border-b ${
                  isDark
                    ? "bg-slate-950/70 border-slate-800"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <div className="flex items-center gap-2 font-mono text-xs">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span className={isDark ? "text-slate-300" : "text-gray-700"}>
                    chandan@dev:~/about
                  </span>
                </div>

                {/* View Mode Switch */}
                <div
                  className={`flex rounded-lg p-0.5 text-[11px] font-mono ${
                    isDark ? "bg-slate-800" : "bg-gray-200/80"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setViewMode("profile")}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      viewMode === "profile"
                        ? isDark
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-900 shadow-sm"
                        : isDark
                          ? "text-slate-400 hover:text-white"
                          : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("json")}
                    className={`px-2.5 py-1 rounded-md transition-colors ${
                      viewMode === "json"
                        ? isDark
                          ? "bg-blue-600 text-white"
                          : "bg-white text-gray-900 shadow-sm"
                        : isDark
                          ? "text-slate-400 hover:text-white"
                          : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    whoami.json
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                {viewMode === "profile" ? (
                  <motion.div
                    key="profile"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    {TRAITS.map(({ icon: Icon, title, desc }) => (
                      <div key={title} className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                            isDark
                              ? "bg-slate-800 border-slate-700 text-cyan-400"
                              : "bg-blue-50 border-blue-100 text-blue-600"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3
                            className={`text-sm font-bold ${
                              isDark ? "text-white" : "text-gray-900"
                            }`}
                          >
                            {title}
                          </h3>
                          <p
                            className={`text-xs sm:text-sm mt-0.5 leading-relaxed ${
                              isDark ? "text-slate-400" : "text-gray-600"
                            }`}
                          >
                            {desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.pre
                    key="json"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`rounded-xl p-4 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed ${
                      isDark
                        ? "bg-slate-950/80 text-cyan-300 border border-slate-800"
                        : "bg-slate-900 text-cyan-300"
                    }`}
                  >
                    <code>{WHOAMI_JSON}</code>
                  </motion.pre>
                )}

                {/* Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-5 border-t border-slate-800/40">
                  <a
                    href="https://drive.google.com/file/d/1hLYZvLThBsobtXyW2b0W1OhRZ6Kl0KSC/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-semibold py-2.5 px-5 text-sm shadow-md shadow-blue-500/20 transition-all"
                  >
                    <FaFileAlt className="text-base" />
                    Resume
                  </a>
                  <a
                    href="https://blogsbychandan.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 rounded-xl border font-semibold py-2.5 px-5 text-sm transition-colors ${
                      isDark
                        ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                        : "border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    <FaBlog className="text-base" />
                    My Blog
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
