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

  return (
    <section
      className={`${isDark ? 'bg-gray-900' : 'bg-gray-50'} py-12`}
      id="experience"
    >
      <div className="flex-grow flex flex-col justify-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base font-bold tracking-widest uppercase text-blue-500">
            Experience
          </h2>
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            My Professional Journey
          </h1>
        </div>

        <div className="space-y-5">
          {experiences.map((exp) => {
            const isExpanded = expandedId === exp.id;

            return (
              <div
                key={exp.id}
                className={`rounded-xl shadow-lg transition-all duration-300 overflow-hidden ${
                  isDark ? 'bg-white' : 'bg-gray-900'
                } ${isExpanded ? 'ring-2 ring-blue-500/60' : 'hover:scale-[1.01]'}`}
              >
                {/* Clickable Summary Header */}
                <button
                  type="button"
                  onClick={() => toggleExpand(exp.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <h3 className={`text-xl sm:text-2xl font-bold ${
                        isDark ? 'text-gray-900' : 'text-white'
                      }`}>
                        {exp.role}
                      </h3>
                      {exp.type && (
                        <span className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          isDark
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-blue-900/50 text-blue-300'
                        }`}>
                          {exp.type}
                        </span>
                      )}
                    </div>

                    <div className={`text-base sm:text-lg flex flex-wrap items-center gap-x-2 gap-y-1 ${
                      isDark ? 'text-gray-700' : 'text-gray-300'
                    }`}>
                      <span className="font-semibold">{exp.company}</span>
                      {exp.companyLinkedIn && (
                        <a
                          href={exp.companyLinkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${exp.company} LinkedIn`}
                          className={`inline-flex items-center hover:text-blue-500 transition-colors duration-200 ${
                            isDark ? 'text-blue-600' : 'text-blue-400'
                          }`}
                        >
                          <FaLinkedin className="w-4 h-4 sm:w-5 sm:h-5" />
                        </a>
                      )}
                    </div>

                    <div className={`flex flex-wrap items-center gap-x-5 gap-y-1 text-sm ${
                      isDark ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      <span className="inline-flex items-center">
                        <FaClock className="mr-1.5 flex-shrink-0" />
                        <span className="font-medium">{exp.duration}</span>
                      </span>
                      <span className="inline-flex items-center">
                        <FaMapMarkerAlt className="mr-1.5 flex-shrink-0" />
                        <span>
                          {exp.location}
                          {exp.workType && (
                            <> · <span className="font-medium">{exp.workType}</span></>
                          )}
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className={`flex items-center gap-2 self-start sm:self-center flex-shrink-0 text-sm font-medium ${
                    isDark ? 'text-blue-600' : 'text-blue-400'
                  }`}>
                    <span>{isExpanded ? 'Hide details' : 'View details'}</span>
                    <FaChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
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
                      <div className={`px-6 sm:px-8 pb-6 sm:pb-8 pt-4 border-t ${
                        isDark ? 'border-gray-200' : 'border-gray-800'
                      }`}>
                        <h4 className={`text-xs font-bold uppercase tracking-wider mb-3 ${
                          isDark ? 'text-gray-500' : 'text-gray-400'
                        }`}>
                          Key Responsibilities &amp; Impact
                        </h4>
                        <ul className={`list-disc pl-5 space-y-2.5 ${
                          isDark ? 'text-gray-700' : 'text-gray-300'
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
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;