"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CoreDrive } from "./CoreScene";

const CoreScene = dynamic(() => import("./CoreScene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Poster-first 3D stage. The static render is always painted (and is the final
 * state on mobile / reduced motion / no WebGL). On capable desktops the canvas
 * is imported only once the stage nears the viewport, then cross-fades in.
 */
export function CoreStage({
  drive,
  poster,
  idle,
  priority = false,
  className = "",
}: {
  drive: CoreDrive;
  poster: string;
  idle?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mq.matches && hasWebGL());
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "50% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [enabled]);

  const live = enabled && near;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <Image
        src={poster}
        alt=""
        aria-hidden="true"
        fill
        priority={priority}
        sizes="(min-width: 768px) 60vw, 100vw"
        className={`object-contain transition-opacity duration-1000 ${live && ready ? "opacity-0" : "opacity-100"}`}
      />
      {live && (
        <CoreScene
          drive={drive}
          idle={idle}
          onReady={() => setReady(true)}
          className={`absolute inset-0 transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      )}
    </div>
  );
}
