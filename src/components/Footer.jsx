function Footer({ isDark }) {
  return (
    <footer className="mt-16 pb-8">
      <div
        className={`mx-auto w-full max-w-7xl rounded-3xl px-4 py-6 text-center transition-colors duration-300 sm:px-6 lg:px-8 ${
          isDark
            ? "bg-darkCard text-lightText"
            : "border border-slate-200 bg-white text-darkCard"
        }`}
      >
        <p className="text-sm">(c) 2026 Pramod Pal. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
