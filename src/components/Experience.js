import React, { useState } from "react";
import { useTheme } from '../context/ThemeContext';
import { FaMapMarkerAlt, FaClock, FaLinkedin, FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const Experience = () => {
  const { theme } = useTheme();
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const experiences = [
    {
      id: 1,
      role: "Full Stack Developer Intern",
      company: "Zversal Pvt. Ltd.",
      companyLinkedIn: null,
      type: "Internship",
      duration: "May 2026 - Present",
      location: "Mohali, India",
      workType: null,
      responsibilities: [
        "Developed and maintained multi-tenant e-commerce backend services in Go using Protocol Buffers and ConnectRPC (gRPC / HTTP/JSON) across core domains (Catalogue, Orders, Inventory, and Pricing), deployed on AWS Lambda, DynamoDB, and S3.",
        "Implemented and maintained GitHub Actions CI/CD pipelines and Docker / AWS CloudFormation workflows to automate builds, unit/integration testing, and deployments across sandbox, dev, and prod environments.",
        "Supported application releases and troubleshooting by analyzing AWS CloudWatch structured logs, debugging service and BFF API failures, and validating deployments across environments.",
        "Performed functional, API, and end-to-end integration testing across Go Connect RPCs and the React / TypeScript Store Admin UI, collaborating with developers to resolve defects and improve production reliability."
      ]
    },
    {
      id: 2,
      role: "Back End Developer",
      company: "Do Dash",
      companyLinkedIn: "https://www.linkedin.com/company/dodash/",
      type: "Internship",
      duration: "12 Aug 2024 - 12 Nov 2024",
      location: "Hyderabad, Telangana, India",
      workType: "Hybrid",
      responsibilities: [
        "Developed and optimized the back-end architecture for a quick commerce platform using Node.js, MongoDB, and JavaScript.",
        "Implemented a robust inventory management module, streamlining product tracking, availability, and real-time updates.",
        "Contributing to the development of the trip module, optimizing delivery route planning and driver assignment.",
        "Collaborate closely with front-end teams to ensure seamless integration of back-end functionality with user-facing features."
      ]
    }
  ];

  const isDark = theme === 'dark';
  const cardDark = !isDark;

  return (
    <section
      className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} py-16 sm:py-20`}
      id="experience"
    >
      <div className="flex-grow flex flex-col justify-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base font-bold tracking-widest uppercase text-blue-500">
            Experience
          </h2>
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            My Professional Journey
          </h1>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-6">
          {/* Timeline Rail */}
          <div
            aria-hidden="true"
            className={`absolute left-2 sm:left-3.5 top-2 bottom-2 w-0.5 ${
              isDark
                ? 'bg-gradient-to-b from-cyan-400/70 via-blue-500/40 to-slate-800'
                : 'bg-gradient-to-b from-blue-500 via-blue-300 to-gray-200'
            }`}
          />

          {experiences.map((exp) => {
            const isExpanded = expandedId === exp.id;
            const isCurrent = exp.duration.toLowerCase().includes("present");

            return (
              <div key={exp.id} className="relative">
                {/* Timeline Node Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-6 sm:-left-9 top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                    isCurrent
                      ? isDark
                        ? 'border-emerald-400 bg-slate-900 shadow-[0_0_12px_rgba(52,211,153,0.7)]'
                        : 'border-emerald-500 bg-white shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                      : isDark
                        ? 'border-blue-400 bg-slate-900'
                        : 'border-blue-500 bg-white'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isCurrent ? 'bg-emerald-400 animate-pulse' : 'bg-blue-400'
                    }`}
                  />
                </span>

                {/* Experience Card */}
                <div
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    cardDark
                      ? 'bg-slate-900 border-slate-700/80 hover:border-cyan-400/50 shadow-lg'
                      : 'bg-white border-gray-200 hover:border-blue-400 shadow-lg'
                  } ${
                    isExpanded
                      ? cardDark
                        ? 'border-cyan-400/60 shadow-[0_0_24px_rgba(34,211,238,0.12)]'
                        : 'ring-2 ring-blue-500/40 border-blue-400'
                      : ''
                  }`}
                >
                  {/* Clickable Summary Header */}
                  <button
                    type="button"
                    onClick={() => toggleExpand(exp.id)}
                    aria-expanded={isExpanded}
                    className="w-full text-left p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none"
                  >
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        <h3 className={`text-lg sm:text-2xl font-bold ${
                          cardDark ? 'text-white' : 'text-gray-900'
                        }`}>
                          {exp.role}
                        </h3>
                        {exp.type && (
                          <span className={`text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                            cardDark
                              ? 'bg-blue-500/15 text-cyan-300 border-blue-500/30'
                              : 'bg-blue-50 text-blue-700 border-blue-200'
                          }`}>
                            {exp.type}
                          </span>
                        )}
                        {isCurrent && (
                          <span className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                            cardDark
                              ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}>
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Active
                          </span>
                        )}
                      </div>

                      <div className={`text-base sm:text-lg flex flex-wrap items-center gap-x-2 gap-y-1 ${
                        cardDark ? 'text-slate-200' : 'text-gray-700'
                      }`}>
                        <span className="font-semibold">{exp.company}</span>
                        {exp.companyLinkedIn && (
                          <a
                            href={exp.companyLinkedIn}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${exp.company} LinkedIn`}
                            className={`inline-flex items-center hover:text-cyan-400 transition-colors duration-200 ${
                              cardDark ? 'text-blue-400' : 'text-blue-600'
                            }`}
                          >
                            <FaLinkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                          </a>
                        )}
                      </div>

                      <div className={`flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm ${
                        cardDark ? 'text-slate-400' : 'text-gray-500'
                      }`}>
                        <span className="inline-flex items-center">
                          <FaClock className="mr-1.5 flex-shrink-0 text-blue-400" />
                          <span className="font-medium">{exp.duration}</span>
                        </span>
                        <span className="inline-flex items-center">
                          <FaMapMarkerAlt className="mr-1.5 flex-shrink-0 text-blue-400" />
                          <span>
                            {exp.location}
                            {exp.workType && (
                              <> · <span className="font-medium">{exp.workType}</span></>
                            )}
                          </span>
                        </span>
                      </div>
                    </div>

                    <div className={`flex items-center gap-2 self-start sm:self-center flex-shrink-0 text-xs sm:text-sm font-medium ${
                      cardDark ? 'text-cyan-400' : 'text-blue-600'
                    }`}>
                      <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                      <FaChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expandable Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className={`px-5 sm:px-7 pb-5 sm:pb-7 pt-4 border-t ${
                          cardDark ? 'border-slate-800' : 'border-gray-100'
                        }`}>
                          <h4 className={`text-xs font-mono font-bold uppercase tracking-wider mb-3 ${
                            cardDark ? 'text-slate-400' : 'text-gray-500'
                          }`}>
                            Key Responsibilities &amp; Impact
                          </h4>
                          <ul className={`list-disc pl-5 space-y-2.5 text-sm sm:text-base ${
                            cardDark ? 'text-slate-300' : 'text-gray-700'
                          }`}>
                            {exp.responsibilities.map((responsibility, index) => (
                              <li key={index} className="leading-relaxed">
                                {responsibility}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
