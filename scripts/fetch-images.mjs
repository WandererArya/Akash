// Downloads the generated brand imagery and exports optimised WebP files.
// Usage: node scripts/fetch-images.mjs   (needs network access to the image CDN)
import sharp from "sharp";

const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3JJMAEkLRFdaPFMufKzxQ5vMbB6/";
const jobs = [
  ["hero-texture", "hf_20260926_090119_aefcc943-3ba3-435c-8810-c9e7c3e98290.png", 2400],
  ["solution-digital-marketing", "hf_20260926_090119_2833d98c-88af-4e9a-b3f6-3d4d0f97755e.png", 1400],
  ["solution-ai-automation", "hf_20260926_090119_c521147d-6bcc-4f1d-a1fa-dccaaa487b4a.png", 1400],
  ["solution-websites-ecommerce", "hf_20260926_090119_0fed7d5d-040f-41aa-b6fa-1a88cb94341a.png", 1400],
  ["solution-lead-generation", "hf_20260926_090119_b6f84e6f-2f7b-4c6d-85fd-d7a919aec9b6.png", 1400],
  ["texture-glass", "hf_20260926_090119_5df92718-2098-46dd-8d3e-d90809ab311b.png", 2400],
  ["og-background", "hf_20260926_090119_bc189414-ffc9-48fb-8b21-939ee470e18b.png", 2400],
  ["solution-digital-transformation", "hf_20260926_090246_429ce3cb-2b13-4652-a516-7bcfb0c5758c.png", 1400],
  ["texture-metal", "hf_20260926_090247_9462569d-71ba-4ec1-b552-00e41cda0818.png", 2400],
];

for (const [name, file, width] of jobs) {
  if (!file) {
    console.warn(`skip ${name}: no source`);
    continue;
  }
  const url = file.startsWith("http") ? file : CDN + file;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await sharp(buf).resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(`public/images/${name}.webp`);
  console.log(`✓ ${name}`);
}
