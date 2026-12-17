import { useRef } from "react";
import MagneticButton from "./MagneticButton";
import { prefersReducedMotion } from "../utils";

export default function Hero() {
  const stack = useRef(null);

  const onMove = (e) => {
    if (prefersReducedMotion() || !stack.current) return;
    const x = e.clientX / innerWidth - 0.5;
    const y = e.clientY / innerHeight - 0.5;
    const s = stack.current.style;
    s.setProperty("--ry", -14 + x * 26 + "deg");
    s.setProperty("--rx", 8 - y * 20 + "deg");
    s.setProperty("--px", 50 + x * 60 + "%");
    s.setProperty("--py", 40 + y * 60 + "%");
    s.setProperty("--pa", x * 180 + "deg");
  };

  return (
    <section className="hero" onPointerMove={onMove}>
      <div className="wrap">
        <div>
          <h1>Pampered<br />on sight.</h1>
          <p>Adire fabrics and made-to-order clothing, crafted in heritage and made for you.</p>
          <div className="cta">
            <MagneticButton>Order on WhatsApp</MagneticButton>
            <a className="btn ghost" href="#shop">Browse the collection</a>
          </div>
        </div>
        <div className="scene" aria-hidden="true">
          <div className="stack" ref={stack}>
            <div className="panel a p1" />
            <div className="panel b p2" />
            <div className="panel c p4" />
            <div className="prism" />
          </div>
        </div>
      </div>
    </section>
  );
}
