import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Volume2, VolumeX, Trophy, Sparkles, X, ChevronUp, ChevronDown } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { playClick, playAchievement, playLevelUp } from "../utils/soundFx";

const SECTIONS = [
  { id: "home", label: "Home Base", xp: 15, achievement: "First Contact" },
  { id: "about", label: "About Lore", xp: 15 },
  { id: "skills", label: "Skill Tree", xp: 20, achievement: "Stack Inspector" },
  { id: "experience", label: "Quest Log", xp: 20 },
  { id: "projects", label: "Project Arcade", xp: 20, achievement: "Arcade Explorer" },
  { id: "certificates", label: "Badges", xp: 10 },
  { id: "footer", label: "Comms Link", xp: 10 },
];

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const MAX_XP = SECTIONS.reduce((sum, s) => sum + s.xp, 0);

const GameHUD = () => {
  const { theme, toggleTheme } = useTheme();
  const [visited, setVisited] = useState(() => new Set(["home"]));
  const [achievements, setAchievements] = useState(["First Contact"]);
  const [toast, setToast] = useState(null);
  const [sfxEnabled, setSfxEnabled] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [hudMinimized, setHudMinimized] = useState(false);
  const [commandInput, setCommandInput] = useState("");
  const [consoleLogs, setConsoleLogs] = useState([
    "Welcome to ChandanOS v2.0. Type 'help' for commands.",
  ]);
  const [arcadeBoost, setArcadeBoost] = useState(false);

  const konamiIndexRef = useRef(0);
  const toastTimerRef = useRef(null);
  const inputRef = useRef(null);
  const initialThemeRef = useRef(theme);

  const triggerToast = useCallback(
    (title, subtitle) => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ title, subtitle });
      if (sfxEnabled) playAchievement();
      toastTimerRef.current = setTimeout(() => setToast(null), 3200);
    },
    [sfxEnabled]
  );

  const unlockAchievement = useCallback(
    (name, subtitle) => {
      setAchievements((prev) => {
        if (prev.includes(name)) return prev;
        triggerToast(`Achievement Unlocked: ${name}`, subtitle);
        return [...prev, name];
      });
    },
    [triggerToast]
  );

  // Track section exploration via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sec = SECTIONS.find((s) => s.id === entry.target.id);
          if (!sec) return;

          setVisited((prev) => {
            if (prev.has(sec.id)) return prev;
            const next = new Set(prev);
            next.add(sec.id);

            if (sec.achievement) {
              unlockAchievement(sec.achievement, `Explored ${sec.label} (+${sec.xp} XP)`);
            }
            if (next.size === SECTIONS.length) {
              unlockAchievement("100% Completionist", "Explored every zone of the portfolio!");
              if (sfxEnabled) playLevelUp();
            }
            return next;
          });
        });
      },
      { threshold: 0.35 }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [unlockAchievement, sfxEnabled]);

  // Track theme toggle achievement
  useEffect(() => {
    if (theme !== initialThemeRef.current) {
      unlockAchievement(
        theme === "dark" ? "Night Owl" : "Solar Flare",
        `Switched to ${theme} mode`
      );
    }
  }, [theme, unlockAchievement]);

  // Global keyboard shortcuts: Ctrl+K / ` for Console, Konami code Easter egg
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setConsoleOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape" && consoleOpen) {
        setConsoleOpen(false);
        return;
      }

      const expected = KONAMI_SEQUENCE[konamiIndexRef.current];
      if (e.key === expected || e.key.toLowerCase() === expected) {
        konamiIndexRef.current += 1;
        if (konamiIndexRef.current === KONAMI_SEQUENCE.length) {
          konamiIndexRef.current = 0;
          setArcadeBoost((prev) => !prev);
          unlockAchievement("Cheat Code Activated", "Konami retro boost toggled!");
          if (sfxEnabled) playLevelUp();
        }
      } else {
        konamiIndexRef.current = 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [consoleOpen, unlockAchievement, sfxEnabled]);

  useEffect(() => {
    if (consoleOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [consoleOpen]);

  const currentXP = SECTIONS.reduce(
    (sum, s) => (visited.has(s.id) ? sum + s.xp : sum),
    0
  );
  const progressPct = Math.round((currentXP / MAX_XP) * 100);
  const level = Math.min(5, Math.floor(progressPct / 25) + 1);

  const jumpTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      if (sfxEnabled) playClick();
    }
  };

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const append = (msg) => setConsoleLogs((prev) => [...prev.slice(-6), `> ${raw}`, msg]);

    if (cmd === "help") {
      append("Commands: home, about, skills, experience, projects, certificates, contact, theme, sfx, stats, boost, clear");
    } else if (cmd === "clear") {
      setConsoleLogs(["Console cleared."]);
    } else if (cmd === "theme") {
      toggleTheme();
      append(`Toggled theme.`);
    } else if (cmd === "sfx") {
      setSfxEnabled((prev) => !prev);
      append(`Sound FX ${!sfxEnabled ? "enabled" : "muted"}.`);
    } else if (cmd === "stats") {
      append(`LVL ${level} | XP: ${currentXP}/${MAX_XP} (${progressPct}%) | Badges: ${achievements.join(", ")}`);
    } else if (cmd === "boost" || cmd === "konami") {
      setArcadeBoost((prev) => !prev);
      unlockAchievement("Cheat Code Activated", "Retro arcade glow toggled!");
      append("Arcade boost toggled!");
    } else if (cmd === "contact") {
      jumpTo("footer");
      append("Warping to Comms Link...");
      setConsoleOpen(false);
    } else if (SECTIONS.some((s) => s.id === cmd)) {
      jumpTo(cmd);
      append(`Warping to ${cmd}...`);
      setConsoleOpen(false);
    } else {
      append(`Unknown command '${cmd}'. Type 'help' for options.`);
    }

    setCommandInput("");
  };

  return (
    <>
      {/* Optional Konami / Boost ambient border */}
      {arcadeBoost && (
        <div className="pointer-events-none fixed inset-0 z-40 border-2 border-cyan-400/50 shadow-[inset_0_0_40px_rgba(34,211,238,0.18)]" />
      )}

      {/* Achievement Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            className="fixed top-20 right-4 z-50 flex items-center gap-3 rounded-xl border border-blue-400/40 bg-slate-900/95 px-4 py-3 text-white shadow-xl backdrop-blur-md"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-blue-400">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-300">{toast.title}</p>
              <p className="text-xs text-slate-300">{toast.subtitle}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Game HUD */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 text-xs text-slate-100 shadow-2xl backdrop-blur-md">
          {!hudMinimized && (
            <>
              <div className="flex items-center gap-2 pr-1">
                <span className="inline-flex items-center gap-1 rounded-md bg-blue-500/20 px-2 py-0.5 font-semibold text-blue-300">
                  <Sparkles className="h-3 w-3" /> LVL {level}
                </span>
                <div className="w-20 sm:w-24">
                  <div className="flex justify-between text-[10px] text-slate-400 mb-0.5">
                    <span>XP</span>
                    <span>{progressPct}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = !sfxEnabled;
                  setSfxEnabled(next);
                  if (next) playClick();
                }}
                title={sfxEnabled ? "Mute Sound FX" : "Enable Sound FX"}
                className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
              >
                {sfxEnabled ? <Volume2 className="h-4 w-4 text-cyan-400" /> : <VolumeX className="h-4 w-4" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (sfxEnabled) playClick();
                  setConsoleOpen(true);
                }}
                title="Open Command Console (Ctrl+K)"
                className="flex items-center gap-1 rounded-lg bg-slate-800 px-2 py-1 text-slate-200 hover:bg-blue-600 hover:text-white transition-colors"
              >
                <Terminal className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Ctrl+K</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setHudMinimized((prev) => !prev)}
            title={hudMinimized ? "Expand Game HUD" : "Minimize Game HUD"}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            {hudMinimized ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Command Console Modal */}
      <AnimatePresence>
        {consoleOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setConsoleOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 text-slate-100 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                <div className="flex items-center gap-2 text-sm font-semibold text-blue-300">
                  <Terminal className="h-4 w-4" />
                  <span>ChandanOS Command Console</span>
                </div>
                <button
                  type="button"
                  onClick={() => setConsoleOpen(false)}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-52 space-y-1.5 overflow-y-auto bg-slate-950/70 p-4 font-mono text-xs text-slate-300">
                {consoleLogs.map((line, i) => (
                  <div key={i} className={line.startsWith(">") ? "text-cyan-400" : ""}>
                    {line}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-slate-800 px-4 py-2.5">
                {["home", "skills", "projects", "experience", "stats", "theme", "boost"].map((quick) => (
                  <button
                    key={quick}
                    type="button"
                    onClick={() => runCommand(quick)}
                    className="rounded-md bg-slate-800 px-2 py-1 font-mono text-[11px] text-slate-300 hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    {quick}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(commandInput);
                }}
                className="flex items-center border-t border-slate-800 px-4 py-2.5"
              >
                <span className="mr-2 font-mono text-sm text-blue-400">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={commandInput}
                  onChange={(e) => setCommandInput(e.target.value)}
                  placeholder="Type a command (e.g. projects, stats, help)..."
                  className="w-full bg-transparent font-mono text-sm text-white placeholder-slate-500 focus:outline-none"
                />
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GameHUD;
