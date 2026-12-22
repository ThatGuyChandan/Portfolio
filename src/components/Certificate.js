import React, { useEffect } from "react";
import { useTheme } from "../context/ThemeContext";
import { FiExternalLink } from "react-icons/fi";
import { ShieldCheck } from "lucide-react";
import certi from "../data/Certificate";

const Certificate = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "//cdn.credly.com/assets/utilities/embed.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <section
      className={`${isDark ? "bg-gray-900" : "bg-gray-50"} py-16 sm:py-20`}
      id="certificates"
    >
      <div className="flex-grow flex flex-col justify-center max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base font-bold tracking-widest uppercase text-blue-500">
            Certifications
          </h2>
          <h1
            className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold mt-2 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            My Credentials
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certi.map((certificate) => (
            <div
              key={certificate.id}
              className={`group flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1.5 ${
                isDark
                  ? "bg-slate-900/75 border-slate-700/80 hover:border-cyan-400/50 hover:shadow-[0_0_24px_rgba(34,211,238,0.14)]"
                  : "bg-white border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-xl"
              }`}
            >
              {/* Top Verification Strip */}
              <div
                className={`flex items-center justify-between px-4 py-2.5 border-b text-[11px] font-mono ${
                  isDark
                    ? "border-slate-800 bg-slate-950/60 text-slate-400"
                    : "border-gray-100 bg-gray-50 text-gray-500"
                }`}
              >
                <span className="uppercase tracking-wider font-semibold text-blue-400">
                  {certificate.category}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold border ${
                    isDark
                      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
                      : "bg-emerald-50 text-emerald-700 border-emerald-200"
                  }`}
                >
                  <ShieldCheck className="w-3 h-3" />
                  VERIFIED
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col items-center">
                {/* Credly Badge Embed */}
                <div className="mb-5 flex items-center justify-center rounded-xl bg-white p-3 shadow-inner">
                  <div
                    className="w-44 h-44 flex items-center justify-center"
                    data-iframe-width="176"
                    data-iframe-height="176"
                    data-share-badge-id={certificate.id}
                    data-share-badge-host="https://www.credly.com"
                  />
                </div>

                {/* Certificate Info */}
                <div className="text-center w-full flex-grow flex flex-col justify-between">
                  <div>
                    <h3
                      className={`text-base sm:text-lg font-bold leading-snug ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {certificate.title}
                    </h3>
                    <p
                      className={`text-xs sm:text-sm font-mono mt-1.5 ${
                        isDark ? "text-slate-400" : "text-gray-500"
                      }`}
                    >
                      {certificate.issuer}
                    </p>
                  </div>

                  {/* Working External Link */}
                  <a
                    href={certificate.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-5 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isDark
                        ? "bg-blue-500/20 text-cyan-300 border border-blue-500/30 hover:bg-blue-500/30"
                        : "bg-blue-50 text-blue-600 border border-blue-100 hover:bg-blue-100"
                    }`}
                  >
                    <FiExternalLink className="w-4 h-4" />
                    View Credential
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificate;
