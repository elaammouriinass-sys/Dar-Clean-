// Hero layout adapted from Tailark's Hero Section 3, listed on 21st.dev.
// See licenses/tailark-MIT.txt.
import { animate, stagger } from "framer-motion";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches) {
  const copy = document.querySelectorAll(".hero-showcase .hero-copy > *");
  const visual = document.querySelector(".hero-showcase .hero-visual");
  if (copy.length) {
    animate(copy, { opacity: [0, 1], y: [14, 0] }, {
      duration: 0.48, delay: stagger(0.07), ease: "easeOut"
    });
  }
  if (visual) {
    animate(visual, { opacity: [0, 1], scale: [0.97, 1] }, {
      duration: 0.65, delay: 0.12, ease: "easeOut"
    });
  }
}
