import React from "react";

function About({ isDark }) {
  return (
    <section id="about" className="scroll-mt-20 py-20">
      <div className={`mx-auto w-full max-w-7xl rounded-3xl border p-8 transition-colors duration-300 ${isDark ? "border-slate-700 bg-slate-800 text-lightText" : "border-slate-200 bg-white text-darkCard"}`}>
        <h2 className="text-3xl font-bold">About Me</h2>

        <div className={`mt-6 space-y-4 text-base leading-8 sm:text-lg ${isDark ? "text-slate-300" : "text-slate-700"}`}>
          <p>
            I am an aspiring Full Stack Developer passionate about building scalable,
            high-performance web applications.
          </p>

          <p>
            With strong foundations in HTML, CSS, JavaScript, React, and SQL, I enjoy
            transforming ideas into structured and efficient digital solutions.
          </p>

          <p>
            I have developed real-world projects like an Inventory Management System,
            where I implemented authentication, database management, and responsive UI
            design.
          </p>

          <p>
            I continuously upgrade my skills to stay aligned with modern development
            trends, focusing on clean architecture, backend logic, and AI-integrated
            web systems.
          </p>

          <p className={`rounded-xl border px-4 py-3 font-medium ${isDark ? "border-slate-600 bg-slate-900/40 text-slate-200" : "border-slate-200 bg-slate-50 text-slate-800"}`}>
            My goal is to become a highly skilled full stack engineer capable of
            designing efficient, secure, and scalable systems for real-world
            applications.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
