import { useEffect, useRef, useState } from "react";
import WaLink from "./WaLink";
import { fabricMessage, clothingMessage } from "../config";
import { prefersReducedMotion } from "../utils";

export default function Product({ name, pattern, fabric }) {
  const root = useRef(null);
  const tilt = useRef(null);
  const art = useRef(null);
  const [shown, setShown] = useState(false);

  // scroll reveal
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setShown(true), io.disconnect()),
      { threshold: 0.15 }
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // 3D tilt + prism sheen follow the pointer
  const onMove = (e) => {
    const r = root.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    if (!prefersReducedMotion()) {
      tilt.current.style.setProperty("--ry", (x - 0.5) * 16 + "deg");
      tilt.current.style.setProperty("--rx", (0.5 - y) * 14 + "deg");
    }
    art.current.style.setProperty("--mx", x * 100 + "%");
    art.current.style.setProperty("--my", y * 100 + "%");
  };
  const onLeave = () => {
    tilt.current.style.setProperty("--ry", "0deg");
    tilt.current.style.setProperty("--rx", "0deg");
  };

  return (
    <WaLink
      msg={fabric ? fabricMessage(name) : clothingMessage(name)}
      className={`card ${fabric ? "" : "arch"} ${shown ? "in" : ""}`}
      ref={root}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="tilt" ref={tilt}>
        <div className={`art ${pattern}`} ref={art}>
          <span className="tag">{fabric ? "Fabric" : "Made-to-order clothing"}</span>
        </div>
      </div>
      <div className="meta">
        <h3>{name}</h3>
        <p>{fabric ? "Length, colour and price on WhatsApp" : "Send your measurements to order"}</p>
      </div>
    </WaLink>
  );
}
