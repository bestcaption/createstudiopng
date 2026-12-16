import { useEffect, useRef, useState } from "react";
import { useInView, animate, useReducedMotion } from "framer-motion";

export function Counter({ to, suffix = "", duration = 2, decimals }: { to: number; suffix?: string; duration?: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const reduce = useReducedMotion();
  // Starts at the real value so it is never 0 if the animation does not run.
  const [val, setVal] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(v),
      onComplete: () => setVal(to),
    });
    return () => {
      controls.stop();
      setVal(to);
    };
  }, [inView, reduce, to, duration]);

  const display = to >= 1000
    ? Math.round(val).toLocaleString("es-ES")
    : val.toFixed(decimals ?? (to % 1 ? 1 : 0));

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
