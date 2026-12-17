import { useEffect } from "react";
import { prefersReducedMotion } from "../utils";

export default function useSmoothScroll() {
  useEffect(() => {
    const el = document.documentElement;
    const prev = el.style.scrollBehavior;
    el.style.scrollBehavior = prefersReducedMotion() ? "auto" : "smooth";
    return () => { el.style.scrollBehavior = prev; };
  }, []);
}
