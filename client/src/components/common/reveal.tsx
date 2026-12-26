import React, { useEffect, useRef, useState } from "react";

function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "fade-up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade-up" | "fade-in" | "scale-in";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const initialClass =
    variant === "fade-in"
      ? "opacity-0"
      : variant === "scale-in"
      ? "opacity-0 scale-[0.97] translate-y-2.5"
      : "opacity-0 translate-y-4";

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
      }}
      className={`transition-all duration-700 will-change-transform ${
        visible ? "opacity-100 scale-100 translate-y-0" : initialClass
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default Reveal;
