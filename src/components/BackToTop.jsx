import { useEffect, useState } from "react";
import { prefersReducedMotion } from "../utils";

// Appears after the hero; the ring fills with scroll progress.
export default function BackToTop() {
  const [on, setOn] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      setProgress(h > 0 ? scrollY / h : 0);
      setOn(scrollY > innerHeight * 0.7);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      className={`totop ${on ? "on" : ""}`}
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })}
    >
      <svg className="ringsvg" viewBox="0 0 58 58" width="58" height="58" aria-hidden="true">
        <circle cx="29" cy="29" r="27" stroke="rgba(123,1,76,.18)" />
        <circle cx="29" cy="29" r="27" stroke="#7B014C" strokeDasharray="170" strokeDashoffset={170 * (1 - progress)} />
      </svg>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
