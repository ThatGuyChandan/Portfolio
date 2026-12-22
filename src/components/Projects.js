import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ArrowUpRight,
  X,
  Pause,
  Play,
  Terminal,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import projectsData from "../data/ProjectData.js";
import ProjectCard from "./ProjectCard";
import useWindowSize from "../hooks/useWindowSize";

const AUTO_SLIDE_MS = 8000;

const Projects = () => {
  const [projects] = useState(projectsData);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const { theme } = useTheme();
  const { width } = useWindowSize();

  const isDark = theme === "dark";
  const isPaused = isHovered || userPaused || Boolean(selectedProject);

  const getProjectsToShow = useCallback(() => {
    if (width < 768) return 1;
    if (width < 1024) return 2;
    return 3;
  }, [width]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
  }, [projects.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + projects.length) % projects.length);
  }, [projects.length]);

  // Auto-advance carousel unless paused or inspecting a project
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(handleNext, AUTO_SLIDE_MS);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Close Mission Briefing modal on Escape
  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const projectsToShow = getProjectsToShow();
  const visibleProjects = [];
  for (let i = 0; i < projectsToShow; i++) {
    visibleProjects.push(projects[(currentIndex + i) % projects.length]);
  }

  return (
    <div
      className={`antialiased font-sans ${isDark ? "bg-gray-900" : "bg-gray-100"} py-20`}
      id="projects"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-base font-bold tracking-widest uppercase text-blue-500">
            Projects
          </h2>
          <h1
            className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold mt-2 ${
              isDark ? "text-white" : "text-gray-900"
            }`}
          >
            Some of My Recent Work
          </h1>
        </div>

        {/* Arcade Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <div className="flex flex-wrap justify-center items-stretch -mx-3">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={`${project.id}-${currentIndex}`}
                  project={project}
                  onInspect={setSelectedProject}
                />
              ))}
            </div>
          </AnimatePresence>

          {/* Arcade Controls Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-1">
            {/* Quest Counter & Play/Pause */}
            <div className="flex items-center gap-2.5">
              <span
                className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                  isDark
                    ? "bg-slate-800/80 border-slate-700 text-cyan-300"
                    : "bg-white border-gray-200 text-blue-600"
                }`}
              >
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(projects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setUserPaused((prev) => !prev)}
                aria-label={userPaused ? "Resume auto-slide" : "Pause auto-slide"}
                className={`inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg border transition-colors ${
                  isDark
                    ? "bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500"
                    : "bg-white border-gray-200 text-gray-600 hover:text-gray-900"
                }`}
              >
                {userPaused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                {userPaused ? "Paused" : "Auto"}
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex items-center gap-1.5">
              {projects.map((proj, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Jump to ${proj.name}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-7 bg-gradient-to-r from-blue-500 to-cyan-400"
                        : isDark
                          ? "w-2 bg-slate-700 hover:bg-slate-500"
                          : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                );
              })}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className={`rounded-xl p-2.5 border transition-colors ${
                  isDark
                    ? "bg-slate-800/80 border-slate-700 text-white hover:border-cyan-400/60 hover:bg-slate-800"
                    : "bg-white border-gray-200 text-gray-800 hover:bg-gray-50"
                }`}
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className={`rounded-xl p-2.5 border transition-colors ${
                  isDark
                    ? "bg-slate-800/80 border-slate-700 text-white hover:border-cyan-400/60 hover:bg-slate-800"
                    : "bg-white border-gray-200 text-gray-800 hover:bg-gray-50"
                }`}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* GitHub CTA */}
        <div className="mt-14 text-center">
          <p className={`text-base ${isDark ? "text-gray-300" : "text-gray-700"} mb-4`}>
            Explore more projects on my GitHub profile.
          </p>
          <a
            href="https://github.com/ThatGuyChandan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 rounded-xl text-base font-medium text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg shadow-blue-500/20 transition-all"
          >
            Visit GitHub
            <ArrowRight className="ml-2.5 h-5 w-5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Mission Briefing Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-100"
                  : "border-gray-200 bg-white text-gray-900"
              }`}
            >
              {/* Modal Top Bar */}
              <div
                className={`flex items-center justify-between border-b px-5 py-3.5 ${
                  isDark ? "border-slate-800 bg-slate-950/60" : "border-gray-100 bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold text-blue-400">
                    MISSION BRIEFING // QUEST {String(selectedProject.id).padStart(2, "0")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close mission briefing"
                  className={`rounded-lg p-1.5 transition-colors ${
                    isDark
                      ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                      : "text-gray-500 hover:bg-gray-200 hover:text-gray-900"
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    {selectedProject.name}
                  </h2>
                  <p
                    className={`mt-3 text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                      isDark ? "text-slate-300" : "text-gray-600"
                    }`}
                  >
                    {selectedProject.details || selectedProject.summary}
                  </p>
                </div>

                {/* Full Tech Loadout */}
                {selectedProject.technologies && selectedProject.technologies.length > 0 && (
                  <div>
                    <h3
                      className={`text-xs font-mono uppercase tracking-wider mb-2.5 ${
                        isDark ? "text-slate-400" : "text-gray-500"
                      }`}
                    >
                      Tech Loadout ({selectedProject.technologies.length})
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`text-xs font-mono px-2.5 py-1 rounded-md ${
                            isDark
                              ? "bg-slate-800 text-cyan-200 border border-slate-700"
                              : "bg-blue-50 text-blue-700 border border-blue-100"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Modal Actions */}
                <div
                  className={`pt-4 border-t flex flex-wrap items-center gap-3 ${
                    isDark ? "border-slate-800" : "border-gray-100"
                  }`}
                >
                  {selectedProject.liveLink && (
                    <a
                      href={selectedProject.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 transition-all"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                      Launch Live Demo
                    </a>
                  )}
                  {selectedProject.github && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                        isDark
                          ? "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
                          : "border-gray-200 bg-gray-100 text-gray-800 hover:bg-gray-200"
                      }`}
                    >
                      <Github className="w-4 h-4" />
                      View Source
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Projects;
