import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { tagline } from "@/content/site";

export const alt = "AxonVortex — Build Smarter. Market Better. Grow Faster.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const color = { blue: "#3b82f6", white: "#efece4", amber: "#f4ba00" } as const;

export default async function Image() {
  const root = process.cwd();
  const [regular, semibold, bg] = await Promise.all([
    readFile(path.join(root, "src/assets/fonts/Poppins-Regular.ttf")),
    readFile(path.join(root, "src/assets/fonts/Poppins-SemiBold.ttf")),
    sharp(path.join(root, "public/images/og-background.webp")).resize(1200, 630, { fit: "cover" }).jpeg({ quality: 85 }).toBuffer(),
  ]);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0f2747", fontFamily: "Poppins" }}>
        <img src={`data:image/jpeg;base64,${bg.toString("base64")}`} width={1200} height={630} style={{ position: "absolute", inset: 0 }} alt="" />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, padding: "0 80px", width: "100%" }}>
          {/* TODO(logo): swap for the approved horizontal lockup once supplied */}
          <div style={{ fontSize: 26, fontWeight: 600, letterSpacing: 8, color: "#efece4" }}>AXONVORTEX</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 72, fontWeight: 600, lineHeight: 1.05 }}>
            {tagline.parts.map((p) => (
              <span key={p.text} style={{ color: color[p.tone] }}>
                {p.text}
              </span>
            ))}
          </div>
          <div style={{ fontSize: 26, color: "#9aa3b2", maxWidth: 620 }}>AI-driven digital growth for businesses ready to move forward.</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Poppins", data: regular, weight: 400, style: "normal" },
        { name: "Poppins", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
