import { useEffect, useRef } from "react";

// A soft glow that follows the mouse on larger screens.
export default function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const move = (e) => {
      el.style.background = `radial-gradient(600px at ${e.clientX}px ${e.clientY}px, rgba(45, 120, 140, 0.15), transparent 80%)`;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return <div ref={ref} className="pointer-events-none fixed inset-0 z-30 hidden transition duration-300 lg:block" aria-hidden />;
}
