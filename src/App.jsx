import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FlyingBird from "./components/FlyingBird";
import About from "./sections/About";
import Home from "./sections/Home";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import resumeFile from "./data/ResumefullStackDev.pdf";
import Skill from "./sections/Skill";

function App() {
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) return savedTheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? "bg-slate-900 text-lightText" : "bg-slate-50 text-darkCard"}`}>
      <FlyingBird resumeUrl={resumeFile} isDark={isDark} />
      <Navbar
        isDark={isDark}
        resumeUrl={resumeFile}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />
      <main className="pt-20">
        <Home isDark={isDark} />
        <About isDark={isDark} />
        <Projects isDark={isDark} />
        <Skill isDark={isDark} />
        <Contact isDark={isDark} />
      </main>
      <Footer isDark={isDark} />
    </div>
  );
}

export default App;
