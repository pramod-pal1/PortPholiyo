import { useEffect, useRef, useState } from "react";

function FlyingBird({ resumeUrl = "/resume.pdf", isDark }) {
  const timerRef = useRef(null);
  const [flight, setFlight] = useState(null);

  const scheduleNextFlight = () => {
    const wait = 900 + Math.random() * 1800;
    timerRef.current = setTimeout(() => {
      const direction = Math.random() > 0.5 ? "drift-right" : "drift-left";
      const left = 8 + Math.random() * 78;
      const duration = 12 + Math.random() * 6;
      const size = 28 + Math.random() * 18;
      setFlight({
        id: Date.now(),
        direction,
        left,
        duration,
        size,
      });
    }, wait);
  };

  useEffect(() => {
    scheduleNextFlight();
    return () => clearTimeout(timerRef.current);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {flight && (
        <a
          key={flight.id}
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Open resume"
          className={`pointer-events-auto floating-bubble ${flight.direction}`}
          style={{
            left: `${flight.left}vw`,
            width: `${flight.size}px`,
            height: `${flight.size}px`,
            animationDuration: `${flight.duration}s`,
          }}
          onAnimationEnd={() => {
            setFlight(null);
            scheduleNextFlight();
          }}
        >
          <span
            className={`bubble-core ${
              isDark ? "bubble-dark" : "bubble-light"
            }`}
          />
        </a>
      )}
    </div>
  );
}

export default FlyingBird;
