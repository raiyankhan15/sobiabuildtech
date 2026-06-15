import { useEffect, useRef } from "react";

// Adds .in-view class when element enters viewport — triggers CSS reveal animations.
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );
    const targets = el.querySelectorAll(".reveal");
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [threshold]);

  return ref;
}
