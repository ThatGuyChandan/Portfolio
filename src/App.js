import React, { useState, useEffect, Suspense, lazy } from "react";
import { ThemeProvider } from "./context/ThemeContext";
import "./App.css";
import Home from "./components/Home";
import NavBar from "./components/NavBar";

const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Experience = lazy(() => import("./components/Experience"));
const Projects = lazy(() => import("./components/Projects"));
const Certifiacte = lazy(() => import("./components/Certificate"));
const Footer = lazy(() => import("./components/Footer"));
const GameHUD = lazy(() => import("./components/GameHUD"));

function App() {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <ThemeProvider value={{ theme, toggleTheme }}>
      <div className={`${theme === "dark" ? "bg-gray-900" : "bg-gray-50"}`}>
        <NavBar />
        <section id="home">
          <Home />
        </section>
        <Suspense fallback={<div className="py-20 text-center text-sm text-gray-400">Loading section...</div>}>
          <section id="about">
            <About />
          </section>
          <section id="skills">
            <Skills />
          </section>
          <section id="experience">
            <Experience />
          </section>
          <section id="projects">
            <Projects />
          </section>
          <section id="certificates">
            <Certifiacte />
          </section>
          <section id="footer">
            <Footer />
          </section>
          <GameHUD />
        </Suspense>
      </div>
    </ThemeProvider>
  );
}

export default App;
