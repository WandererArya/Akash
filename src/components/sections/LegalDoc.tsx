import { readFile } from "node:fs/promises";
import path from "node:path";
import { marked } from "marked";

/**
 * Renders a supplied legal document (Markdown). `[bracketed]` fields that the
 * owner still has to fill in are highlighted as placeholders. The source files
 * are first-party content in the repo, not user input.
 */
export async function LegalDoc({ file, title }: { file: "privacy" | "terms"; title: string }) {
  const md = await readFile(path.join(process.cwd(), "src/content/legal", `${file}.md`), "utf8");
  let html = await marked.parse(md, { gfm: true });
  // Highlight unfilled [fields] (markdown links were already converted to <a>).
  html = html.replace(/\[([^\]<>]{1,160})\]/g, '<mark class="placeholder" title="Needs the owner\'s real information before publishing">[$1]</mark>');
  return (
    <article className="container-av pb-[var(--section-y)] pt-36 md:pt-44">
      <div className="mx-auto flex max-w-3xl flex-col gap-10">
        <h1 className="text-h1 font-semibold">{title}</h1>
        <div className="legal" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </article>
  );
}
