"use client";

import { useEffect, useRef, useState } from "react";
import "./progress-ruler.scss";

// Scroll progress for the whole page, 0 to 100.
// hidden: removes it from view (and from assistive tech) while the mobile menu is open.
export default function ProgressRuler({ hidden = false }: { hidden?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.round((window.scrollY / max) * 100) : 0;
      ref.current?.style.setProperty("--progress", String(next));
      setProgress(next);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={["jstn-progress-ruler", hidden && "jstn-progress-ruler--hidden"].filter(Boolean).join(" ")}
      aria-hidden={hidden || undefined}
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={progress}
    >
      <div className="jstn-progress-ruler__fill" aria-hidden="true" />
      <div className="jstn-progress-ruler__marker" aria-hidden="true">
        <span className="jstn-progress-ruler__value">{String(progress).padStart(2, "0")}%</span>
      </div>
    </div>
  );
}
