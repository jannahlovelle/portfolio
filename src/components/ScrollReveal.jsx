import { Children, cloneElement, useEffect, useRef, useState } from "react";

export default function ScrollReveal({
  children,
  className = "",
  stagger = 120,
  baseDelay = 0,
  threshold = 0.15,
}) {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin: "0px 0px -10% 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  const animatedChildren = Children.toArray(children).map((child, index) => {
    if (!child || typeof child !== "object") return child;

    const childClassName = [
      child.props.className,
      "transition-all duration-700 ease-out will-change-transform",
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6",
    ]
      .filter(Boolean)
      .join(" ");

    return cloneElement(child, {
      className: childClassName,
      style: {
        ...(child.props.style ?? {}),
        transitionDelay: `${baseDelay + index * stagger}ms`,
      },
    });
  });

  return (
    <div ref={containerRef} className={className}>
      {animatedChildren}
    </div>
  );
}
