import skillsData from "../data/skillsData";

function Skill({ isDark }) {
  return (
    <section id="skills" className="scroll-mt-20 py-20">
      <div
        className={`mx-auto w-full max-w-7xl rounded-3xl border p-8 transition-colors duration-300 ${
          isDark
            ? "border-slate-700 bg-slate-800 text-lightText"
            : "border-slate-200 bg-white text-darkCard"
        }`}
      >
        <h2 className="text-3xl font-bold">Skills</h2>
        <p className={`mt-3 text-sm ${isDark ? "text-slate-300" : "text-slate-600"}`}>
          Core technologies grouped by domain. You can edit these anytime based on your stack.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillsData.map((category) => (
            <article
              key={category.title}
              className={`rounded-2xl border p-5 ${
                isDark ? "border-slate-600 bg-slate-900" : "border-slate-200 bg-slate-50"
              }`}
            >
              <h3 className="text-lg font-bold">{category.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((item) => (
                  <span
                    key={item}
                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                      isDark
                        ? "border-slate-500 bg-slate-800 text-slate-200"
                        : "border-slate-300 bg-white text-slate-700"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skill;
