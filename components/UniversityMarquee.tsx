"use client";

import { useEffect, useRef, useState } from "react";

const universities = [
  "University of Manchester (UK)",
  "University of Leeds (UK)",
  "University of Warwick (UK)",
  "University of Bristol (UK)",
  "University of Birmingham (UK)",
  "Queen Mary University of London (UK)",
  "University of Glasgow (UK)",
  "University of Melbourne (Australia)",
  "UNSW Sydney (Australia)",
  "Monash University (Australia)",
  "Arizona State University (USA)",
  "Northeastern University (USA)",
  "University of Toronto (Canada)",
  "University of Waterloo (Canada)",
  "TU Munich (Germany)",
];

export default function UniversityMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    let offset = 0;
    let frameId: number;

    const step = () => {
      const el = trackRef.current;
      if (el && !paused) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          offset += 1.1;
          if (offset >= halfWidth) {
            offset = 0;
          }
          el.style.transform = `translate3d(-${offset}px, 0, 0)`;
        }
      }
      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [paused]);

  const items = [...universities, ...universities];

  return (
    <section className="trust-strip">
      <div className="container">
        <span className="trust-label">
          Official University Alliances — UK, Australia, USA, Canada &amp; Germany
        </span>
      </div>
      <div
        className="marquee-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "44px",
            width: "max-content",
            willChange: "transform",
          }}
        >
          {items.map((uni, i) => (
            <span
              key={`${uni}-${i}`}
              className="marquee-item"
              aria-hidden={i >= universities.length}
            >
              {uni}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
