"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const number = (value) => String(value).padStart(2, "0");

export default function StudyGallery({ studies }) {
  const [active, setActive] = useState(0);
  const touch = useRef(null);

  function move(delta) {
    setActive((previous) => (previous + delta + studies.length) % studies.length);
  }

  return (
    <figure className="gallery relative overflow-hidden bg-stone text-white"
      data-hero-image aria-label="AI-generated concept studies" aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
      onTouchStart={(event) => { touch.current = event.touches[0]; }}
      onTouchEnd={(event) => {
        if (!touch.current) return;
        const dx = event.changedTouches[0].clientX - touch.current.clientX;
        const dy = event.changedTouches[0].clientY - touch.current.clientY;
        if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(dy))) move(dx > 0 ? -1 : 1);
        touch.current = null;
      }}>
      {studies.map(({ src, alt }, index) => (
        <Image key={src} src={src} fill alt={alt}
          sizes="(max-width: 519px) 236vw, (max-width: 767px) 165vw, (max-width: 1080px) 127vw, 93vw"
          preload={index === 0} fetchPriority={index === 0 ? "high" : "low"}
          aria-hidden={active !== index} className="study object-cover" />
      ))}
      <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between">
        <div className="flex items-center gap-3 tabular-nums max-sm:gap-2" aria-live="polite" aria-atomic="true">
          <span>{number(active + 1)}</span>
          <span className="counter-line" aria-hidden />
          <span>{number(studies.length)}</span>
          <span className="caption-label">AI concept study</span>
          <span className="sr-only">{studies[active].alt}</span>
        </div>
        <div className="flex gap-2.5">
          <button className="round" type="button" aria-label="Previous study" onClick={() => move(-1)}>
            <ArrowLeft aria-hidden strokeWidth={1.4} />
          </button>
          <button className="round" type="button" aria-label="Next study" onClick={() => move(1)}>
            <ArrowRight aria-hidden strokeWidth={1.4} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
