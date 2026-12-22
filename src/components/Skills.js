import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2 } from "lucide-react";
import skillData from "../data/SkillData";
import projectsData from "../data/ProjectData";
import { useTheme } from "../context/ThemeContext";

const ALL_CATEGORY = "All";

const LEVEL_CONFIG = {
  Advanced: {
    pct: 92,
    label: "Advanced",
    barClass: "from-blue-500 to-cyan-400",
    badgeDark: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    badgeLight: "bg-blue-50 text-blue-700 border-blue-200",
  },
  Intermediate: {
    pct: 70,
    label: "Intermediate",
    barClass: "from-indigo-500 to-blue-400",
    badgeDark: "bg-slate-800 text-slate-300 border-slate-700",
    badgeLight: "bg-gray-100 text-gray-600 border-gray-200",
  },
};

function countProjectsUsing(skillName) {
  const target = skillName.toLowerCase().replace(/[^a-z0-9]/g, "");
  return projectsData.filter((proj) =>
    (proj.technologies || []).some((tech) => {
      const normalized = tech.toLowerCase().replace(/[^a-z0-9]/g, "");
      return normalized === target || normalized.includes(target) || target.includes(normalized);
    })
  ).length;
}

const Skills = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const categories = useMemo(() => {
    const unique = Array.from(new Set(skillData.map((s) => s.category)));
    return [ALL_CATEGORY, ...unique];
  }, []);

  const [activeTab, setActiveTab] = useState("Languages");
  const [selectedSkillId, setSelectedSkillId] = useState(null);

  const categoryCounts = useMemo(() => {
    const counts = { [ALL_CATEGORY]: skillData.length };
    skillData.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeTab === ALL_CATEGORY) return skillData;
    return skillData.filter((skill) => skill.category === activeTab);
  }, [activeTab]);

  return (
    <section
      id="skills"
      className={`font-sans py-16 sm:py-20 px-4 sm:px-6 ${
        isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Clean Section Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-base font-bold tracking-widest uppercase text-blue-500">
            Skills
          </h2>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold mt-2">
            My Technical Expertise
          </h1>
        </div>

        {/* Responsive Pill Filter Bar */}
        <div className="mb-8 sm:mb-10 flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap sm:justify-center">
          {categories.map((category) => {
            const isActive = activeTab === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveTab(category);
                  setSelectedSkillId(null);
                }}
                className={`relative shrink-0 inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? isDark
                      ? "border-cyan-400/60 bg-blue-500/20 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.15)]"
                      : "border-blue-500 bg-blue-600 text-white shadow-md"
                    : isDark
                      ? "border-slate-700/80 bg-slate-800/60 text-slate-300 hover:border-slate-500 hover:text-white"
                      : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-mono ${
                    isActive
                      ? isDark
                        ? "bg-cyan-400/20 text-cyan-200"
                        : "bg-white/20 text-white"
                      : isDark
                        ? "bg-slate-700/80 text-slate-400"
                        : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Responsive Skill Matrix Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const levelInfo = LEVEL_CONFIG[skill.level] || LEVEL_CONFIG.Intermediate;
              const isSelected = selectedSkillId === skill.id;
              const projectCount = countProjectsUsing(skill.skill);

              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.2 }}
                  onClick={() =>
                    setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id))
                  }
                  className={`group relative flex flex-col justify-between text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 ${
                    isSelected
                      ? isDark
                        ? "border-cyan-400 bg-slate-800/95 shadow-[0_0_24px_rgba(34,211,238,0.22)]"
                        : "border-blue-500 bg-white shadow-lg ring-2 ring-blue-500/20"
                      : isDark
                        ? "border-slate-700/80 bg-slate-900/75 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.12)]"
                        : "border-gray-200 bg-white hover:border-blue-400 hover:shadow-lg"
                  }`}
                >
                  {/* Top Row: Icon + Level Badge */}
                  <div className="flex items-start justify-between gap-2 w-full">
                    <div
                      className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl text-xl sm:text-2xl transition-transform duration-300 group-hover:scale-110 ${
                        isDark
                          ? "bg-slate-800 text-cyan-400 border border-slate-700/70"
                          : "bg-blue-50 text-blue-600 border border-blue-100"
                      }`}
                    >
                      {skill.icon || <Code2 className="w-5 h-5" />}
                    </div>

                    <span
                      className={`rounded-md border px-1.5 py-0.5 text-[10px] font-mono font-medium ${
                        isDark ? levelInfo.badgeDark : levelInfo.badgeLight
                      }`}
                    >
                      {levelInfo.label}
                    </span>
                  </div>

                  {/* Skill Name & Optional Project Synergy */}
                  <div className="mt-3.5">
                    <h3
                      className={`text-sm sm:text-base font-bold tracking-tight truncate ${
                        isDark ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {skill.skill}
                    </h3>
                    <p
                      className={`mt-0.5 text-[11px] font-mono ${
                        isDark ? "text-slate-400" : "text-gray-500"
                      }`}
                    >
                      {isSelected && projectCount > 0
                        ? `Used in ${projectCount} project${projectCount > 1 ? "s" : ""}`
                        : skill.category}
                    </p>
                  </div>

                  {/* Mastery Bar */}
                  <div className="mt-3 w-full">
                    <div
                      className={`h-1.5 w-full overflow-hidden rounded-full ${
                        isDark ? "bg-slate-800" : "bg-gray-100"
                      }`}
                    >
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${levelInfo.barClass} transition-all duration-500`}
                        style={{ width: `${levelInfo.pct}%` }}
                      />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
