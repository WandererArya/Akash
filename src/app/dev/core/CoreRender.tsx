"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import CoreScene from "@/components/three/CoreScene";
import { createDrive } from "@/components/three/drive";

export function CoreRender() {
  const params = useSearchParams();
  const drive = useMemo(() => {
    const d = createDrive();
    d.settle = Number(params.get("settle") ?? 0);
    return d;
  }, [params]);
  return (
    <div className="fixed inset-0 z-[100]" style={{ background: params.get("bg") ?? "transparent" }}>
      {/* Hide site chrome so a transparent capture contains only the core. */}
      <style>{"header, footer, [role=dialog], .cursor-ring { display: none !important; } html, body { background: transparent !important; }"}</style>
      <CoreScene drive={drive} className="size-full" />
    </div>
  );
}
