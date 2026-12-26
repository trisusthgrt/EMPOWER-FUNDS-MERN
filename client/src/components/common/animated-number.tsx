import { useEffect, useRef, useState } from "react";

function AnimatedNumber({
  value,
  duration = 900,
  formatter = (val) => new Intl.NumberFormat("en-US").format(Math.round(val)),
  className,
}: {
  value: number;
  duration?: number;
  formatter?: (value: number) => string;
  className?: string;
}) {
  const safeTarget = Number.isFinite(value) ? value : 0;
  const [displayValue, setDisplayValue] = useState(0);
  const previousRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayValue(safeTarget);
      previousRef.current = safeTarget;
      return;
    }

    const startValue = previousRef.current;
    const delta = safeTarget - startValue;

    if (Math.abs(delta) < 0.01) {
      setDisplayValue(safeTarget);
      return;
    }

    let frameId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      // easeOutExpo curve for crisp deceleration
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const current = startValue + delta * eased;
      setDisplayValue(current);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        previousRef.current = safeTarget;
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [safeTarget, duration]);

  return <span className={className}>{formatter(displayValue)}</span>;
}

export default AnimatedNumber;
