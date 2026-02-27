import React from "react";
import githubIcon from "../assets/social/github.svg";
import linkedinIcon from "../assets/social/linkedin.svg";
import emailIcon from "../assets/social/email.svg";
import instagramIcon from "../assets/social/instagram.svg";
import profilePic from "../data/profilepic.jpg.jpeg";

function Home({ isDark }) {
  const getMaskStyle = (icon) => ({
    WebkitMask: `url("${icon}") center / contain no-repeat`,
    mask: `url("${icon}") center / contain no-repeat`,
  });

  return (
    <section id="home" className="scroll-mt-20">
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="group flex flex-col items-center gap-6">
          <div
            className={`mt-32 h-[41vh] w-[41vh] max-h-[420px] max-w-[420px] overflow-hidden rounded-full border-4 transition-all duration-300 hover:border-yellow-400 hover:shadow-[0_0_24px_7px_rgba(250,204,21,0.55)] group-hover:border-yellow-400 group-hover:shadow-[0_0_24px_7px_rgba(250,204,21,0.55)] ${isDark ? "border-slate-300" : "border-darkCard"}`}
          >
            <img
              src={profilePic}
              alt="Profile"
              className="h-full w-full object-cover object-[70%_30%]"
            />
          </div>

          <div className="text-center">
            <h1
              className={`animate-fade-up text-4xl font-extrabold tracking-tight transition-all duration-300 group-hover:text-yellow-400 group-hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.75)] sm:text-5xl ${isDark ? "text-lightText" : "text-darkCard"}`}
            >
              Pramod Pal
            </h1>
            <p
              className={`animate-fade-up-delay mt-2 text-lg font-medium transition-all duration-300 group-hover:text-yellow-400 group-hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.75)] sm:text-xl ${isDark ? "text-slate-300" : "text-slate-600"}`}
            >
              Full Stack Developer
            </p>
            <div className="animate-line-grow mx-auto mt-3 h-1 w-24 rounded-full bg-darkCard transition-all duration-300 group-hover:bg-yellow-400 group-hover:shadow-[0_0_10px_rgba(250,204,21,0.8)]" />
          </div>
        </div>

        <div className="flex items-center gap-8">
          <a
            href="https://github.com/pramod-pal1"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="group transition"
          >
            <span
              className={`block h-7 w-7 transition-all duration-300 group-hover:bg-yellow-400 group-hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] ${isDark ? "bg-lightText" : "bg-darkCard"}`}
              style={getMaskStyle(githubIcon)}
            />
          </a>

          <a
            href="https://www.linkedin.com/in/pramod-pal-b84aa830b"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="group transition"
          >
            <span
              className={`block h-7 w-7 transition-all duration-300 group-hover:bg-yellow-400 group-hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] ${isDark ? "bg-lightText" : "bg-darkCard"}`}
              style={getMaskStyle(linkedinIcon)}
            />
          </a>

          <a
            href="mailto:pramodpal0307@gmail.com"
            aria-label="Email"
            className="group transition"
          >
            <span
              className={`block h-7 w-7 transition-all duration-300 group-hover:bg-yellow-400 group-hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] ${isDark ? "bg-lightText" : "bg-darkCard"}`}
              style={getMaskStyle(emailIcon)}
            />
          </a>

          <a
            href="https://www.instagram.com/pramod_pal_3_7_4?igsh=OGM1a29ldjdscDlr"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="group transition"
          >
            <span
              className={`block h-7 w-7 transition-all duration-300 group-hover:bg-yellow-400 group-hover:drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] ${isDark ? "bg-lightText" : "bg-darkCard"}`}
              style={getMaskStyle(instagramIcon)}
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
