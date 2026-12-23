"use client";

import { useEffect, useRef, useState } from "react";
import styles from "../styles/VanParallax.module.css";

const VanParallax = () => {
  const section = useRef<HTMLElement>(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) {
      setNearby(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: "1200px 0px" });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={section}
      className={styles.parallaxSection}
      style={nearby ? undefined : { backgroundImage: "none" }}
      role="img"
      aria-label="Tint It Pro service van parked outside a modern home"
    />
  );
};

export default VanParallax;
