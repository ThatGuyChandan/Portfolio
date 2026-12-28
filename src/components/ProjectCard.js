import React from "react";
import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { Github, ArrowUpRight, Sparkles, Terminal } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const MAX_VISIBLE_TECH = 4;

const ProjectCard = ({ project, onInspect }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const isOnline = Boolean(project.liveLink);
  const visibleTech = project.technologies ? project.technologies.slice(0, MAX_VISIBLE_TECH) : [];
  const extraTechCount = project.technologies
    ? Math.max(0, project.technologies.length - MAX_VISIBLE_TECH)
    : 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.25 }}
      className="w-full sm:w-1/2 lg:w-1/3 px-3 mb-6"
    >
      <div
        onClick={() => onInspect(project)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onInspect(project);
          }
        }}
        className={`group relative rounded-2xl border overflow-hidden h-full flex flex-col cursor-pointer transition-all duration-300 hover:-translate-y-1.5 ${
          isDark
            ? "border-slate-700/80 bg-slate-900/75 hover:border-cyan-400/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.16)]"
            : "border-gray-200 bg-white hover:border-blue-400 hover:shadow-xl"
        }`}
      >
        {/* Top Arcade Cartridge Strip */}
        <div
          className={`flex items-center justify-between px-4 py-2.5 border-b text-[11px] font-mono ${
            isDark
              ? "border-slate-800 bg-slate-950/60 text-slate-400"
              : "border-gray-100 bg-gray-50 text-gray-500"
          }`}
        >
          <span className="flex items-center gap-1.5 font-semibold tracking-wider text-blue-400">
            <Terminal className="w-3.5 h-3.5" />
            QUEST {String(project.id).padStart(2, "0")}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold tracking-wide ${
              isOnline
                ? isDark
                  ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                : isDark
                  ? "bg-slate-800 text-slate-300 border border-slate-700"
                  : "bg-gray-100 text-gray-600 border border-gray-200"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isOnline ? "bg-emerald-400 animate-pulse" : "bg-slate-400"
              }`}
            />
            {isOnline ? "ONLINE" : "SOURCE"}
          </span>
        </div>

        {/* Card Body */}
        <div className="p-5 flex-grow flex flex-col">
          <div className="flex-grow">
            <h3
              className={`text-lg font-bold tracking-tight group-hover:text-cyan-400 transition-colors ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {project.name}
            </h3>
            <p
              className={`text-sm mt-2 leading-relaxed line-clamp-3 ${
                isDark ? "text-slate-300/80" : "text-gray-600"
              }`}
            >
              {project.summary}
            </p>
          </div>

          {/* Tech Loadout */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <span
                key={tech}
                className={`text-[11px] font-mono px-2 py-0.5 rounded-md ${
                  isDark
                    ? "bg-slate-800/90 text-cyan-200/90 border border-slate-700/70"
                    : "bg-blue-50 text-blue-700 border border-blue-100"
                }`}
              >
                {tech}
              </span>
            ))}
            {extraTechCount > 0 && (
              <span
                className={`text-[11px] font-mono px-2 py-0.5 rounded-md ${
                  isDark ? "bg-slate-800 text-slate-400" : "bg-gray-100 text-gray-500"
                }`}
              >
                +{extraTechCount}
              </span>
            )}
          </div>

          {/* Action Row */}
          <div
            className={`mt-4 pt-3 border-t flex items-center justify-between gap-2 ${
              isDark ? "border-slate-800" : "border-gray-100"
            }`}
          >
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors ${
                    isDark
                      ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <Github size={13} />
                  Code
                </a>
              )}
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg transition-colors ${
                    isDark
                      ? "bg-blue-500/20 text-blue-300 hover:bg-blue-500/30"
                      : "bg-blue-50 text-blue-600 hover:bg-blue-100"
                  }`}
                >
                  <ArrowUpRight size={13} />
                  Play
                </a>
              )}
            </div>

            <span
              className={`inline-flex items-center gap-1 text-xs font-semibold ${
                isDark
                  ? "text-cyan-400 group-hover:text-cyan-300"
                  : "text-blue-600 group-hover:text-blue-700"
              }`}
            >
              <Sparkles size={13} />
              Briefing
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    id: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    summary: PropTypes.string.isRequired,
    details: PropTypes.string.isRequired,
    github: PropTypes.string,
    liveLink: PropTypes.string,
    technologies: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  onInspect: PropTypes.func.isRequired,
};

export default ProjectCard;
