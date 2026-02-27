import React from "react";
import ProjectCard from "../components/ProjectCard";
import projectsData from "../data/projectsData";

function Projects({ isDark }) {
  return (
    <section id="projects" className="scroll-mt-20 py-20">
      <div
        className={`mx-auto w-full max-w-7xl rounded-3xl border p-8 transition-colors duration-300 ${
          isDark
            ? "border-slate-700 bg-slate-800 text-lightText"
            : "border-slate-200 bg-white text-darkCard"
        }`}
      >
        <h2 className="text-3xl font-bold">Projects</h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
