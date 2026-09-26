import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CoreRender } from "./CoreRender";

// Development-only: renders the core full-frame on a transparent background so
// the poster/fallback images are captured from the real scene.
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <Suspense>
      <CoreRender />
    </Suspense>
  );
}
