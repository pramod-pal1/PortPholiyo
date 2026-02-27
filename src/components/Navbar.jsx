
function Navbar({ isDark, onToggleTheme, resumeUrl }) {
  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-center ${
        isDark ? "bg-slate-900" : "bg-slate-50"
      }`}
    >
       
        <div className={`flex justify-between items-center max-w-7xl w-full border-4
        px-7 py-1 rounded-3xl transition-colors duration-300
        ${
          isDark
            ? "bg-darkCard border-slate-300 text-lightText"
            : "bg-white border-darkCard text-darkCard"
        }
        
        `}>
            <div className="lgo w-[40%] flex items-center">
              <button
                type="button"
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                onClick={onToggleTheme}
                className={`relative h-9 w-16 rounded-full transition-colors duration-500 ${
                  isDark ? "bg-slate-600" : "bg-amber-200"
                }`}
              >
                <span
                  className={`absolute top-1 left-1 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-500 ${
                    isDark ? "translate-x-7 rotate-180" : "translate-x-0 rotate-0"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className={`h-4 w-4 text-amber-500 transition-all duration-300 ${
                      isDark ? "scale-0 opacity-0" : "scale-100 opacity-100"
                    }`}
                    fill="currentColor"
                  >
                    <path d="M12 2a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Zm0 17a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1Zm10-8a1 1 0 0 1 0 2h-1a1 1 0 1 1 0-2h1ZM4 12a1 1 0 0 1-1 1H2a1 1 0 1 1 0-2h1a1 1 0 0 1 1 1Zm14.36-6.95a1 1 0 0 1 1.41 1.42l-.71.7a1 1 0 1 1-1.41-1.41l.7-.71ZM6.35 17.65a1 1 0 0 1 1.41 1.41l-.7.71a1 1 0 1 1-1.42-1.41l.71-.71Zm12.71 1.42a1 1 0 0 1-1.41 0l-.7-.71a1 1 0 1 1 1.41-1.41l.7.7a1 1 0 0 1 0 1.42ZM7.06 7.17a1 1 0 0 1-1.41 0l-.71-.7a1 1 0 0 1 1.42-1.42l.7.71a1 1 0 0 1 0 1.41ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Z" />
                  </svg>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className={`absolute h-4 w-4 text-slate-700 transition-all duration-300 ${
                      isDark ? "scale-100 opacity-100" : "scale-0 opacity-0"
                    }`}
                    fill="currentColor"
                  >
                    <path d="M14.5 2a9.5 9.5 0 1 0 7.5 15.33 1 1 0 0 0-1.26-1.52A7.5 7.5 0 0 1 11.7 5.76a1 1 0 0 0-1.52-1.26A9.47 9.47 0 0 0 14.5 2Z" />
                  </svg>
                </span>
              </button>
            </div>
            <div className="nav flex items-center justify-end gap-2 w-[60%]">
                <a className={`py-1.5 px-5 rounded-3xl font-bold transition ${isDark ? "hover:bg-slate-600 text-lightText" : "hover:bg-gray-300 text-darkCard"}`} href="#home">Home</a>
                <a className={`py-1.5 px-5 rounded-3xl font-bold transition ${isDark ? "hover:bg-slate-600 text-lightText" : "hover:bg-gray-300 text-darkCard"}`} href="#about">About</a>
                <a className={`py-1.5 px-5 rounded-3xl font-bold transition ${isDark ? "hover:bg-slate-600 text-lightText" : "hover:bg-gray-300 text-darkCard"}`} href="#projects">Projects</a>
                <a className={`py-1.5 px-5 rounded-3xl font-bold transition ${isDark ? "hover:bg-slate-600 text-lightText" : "hover:bg-gray-300 text-darkCard"}`} href="#skills">Skills</a>
                <a className={`py-1.5 px-5 rounded-3xl font-bold transition ${isDark ? "hover:bg-slate-600 text-lightText" : "hover:bg-gray-300 text-darkCard"}`} href="#contact">Contact</a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open resume"
                  className={`ml-1 rounded-xl p-2 transition-all duration-300 hover:text-yellow-400 hover:drop-shadow-[0_0_8px_rgba(250,204,21,0.85)] ${isDark ? "text-lightText" : "text-darkCard"}`}
                >
                  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                    <path d="M7 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-6-6H7Zm6 1.5L17.5 8H13V3.5ZM9 12a1 1 0 1 1 0-2h6a1 1 0 1 1 0 2H9Zm0 4a1 1 0 1 1 0-2h6a1 1 0 1 1 0 2H9Z" />
                  </svg>
                </a>
            </div>
        </div>

    </div>
  );
}

export default Navbar;
