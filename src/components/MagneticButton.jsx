import { useEffect, useRef } from "react";
import WaLink from "./WaLink";
import { prefersReducedMotion } from "../utils";

// Slightly magnetic: pulls toward the cursor when it gets close.
export default function MagneticButton({ children, msg }) {
  const btn = useRef(null);
  const inner = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const move = (e) => {
      const b = btn.current, s = inner.current;
      if (!b || !s) return;
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) < 130) {
        b.style.transform = `translate(${dx * 0.22}px,${dy * 0.3}px)`;
        s.style.transform = `translate(${dx * 0.08}px,${dy * 0.1}px)`;
      } else {
        b.style.transform = "";
        s.style.transform = "";
      }
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <WaLink msg={msg} className="btn mag" ref={btn}>
      <span ref={inner}>{children}</span>
    </WaLink>
  );
}
