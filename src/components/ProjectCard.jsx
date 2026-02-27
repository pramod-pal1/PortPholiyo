function ProjectCard({ project, isDark }) {
  return (
    <article
      className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
        isDark
          ? "border-slate-700 bg-slate-900 hover:shadow-[0_12px_28px_rgba(15,23,42,0.45)]"
          : "border-slate-200 bg-white hover:shadow-[0_12px_28px_rgba(15,23,42,0.12)]"
      }`}
    >
      <img
        src={project.image}
        alt={project.title}
        className={`h-52 w-full object-contain p-2 ${
          isDark ? "bg-slate-800" : "bg-slate-50"
        }`}
        loading="lazy"
      />

      <div className="p-5">
        <h3
          className={`text-xl font-bold ${
            isDark ? "text-lightText" : "text-darkCard"
          }`}
        >
          {project.title}
        </h3>

        <p
          className={`mt-3 text-sm leading-7 ${
            isDark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                isDark
                  ? "border-slate-600 bg-slate-800 text-slate-200"
                  : "border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
