"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { experts } from "@/lib/experts";

const SLOT_COUNT = experts.length;

export function HeroOrbit() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || paused) return;

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % SLOT_COUNT);
    }, 3200);

    return () => window.clearInterval(timer);
  }, [paused]);

  const featured = experts[active];

  return (
    <div
      className="orbit"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="orbit-stage" aria-live="polite">
        {experts.map((expert, index) => {
          const slot = (index - active + SLOT_COUNT) % SLOT_COUNT;
          return (
            <figure key={expert.id} className={`orbit-person slot-${slot}`}>
              <Image
                src={expert.photo}
                alt={expert.name}
                width={432}
                height={575}
                priority={index === 0}
                sizes={slot === 0 ? "(max-width: 900px) 58vw, 280px" : "(max-width: 900px) 24vw, 120px"}
              />
            </figure>
          );
        })}
      </div>
      <p className="orbit-caption">
        <strong>{featured.name}</strong>
        <span>{featured.role}</span>
      </p>
    </div>
  );
}
