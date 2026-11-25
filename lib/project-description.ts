export type DescriptionBlock =
  | { type: "paragraph"; text: string }
  | { type: "code"; text: string }
  | { type: "header"; text: string }
  | { type: "bullets"; text: string };

/**
 * Lines that only ever show up in a shell prompt or a directory tree.
 * Detecting them lets every project keep a plain-text `description` while
 * still rendering command blocks in monospace.
 */
const CODE_LINE =
  /^\s*(?:[├│─]|cd\s|npm\s|npx\s|yarn\s|pnpm\s|pip\s|python3?\s|uvicorn\s|docker\s|git\s|source\s|sudo\s|apt\s)/;

/**
 * Short, punctuation-free single lines are treated as subsection headers so
 * each project description gets a clear visual hierarchy without extra markup.
 */
const HEADER_LINE = /^[A-Za-z0-9][A-Za-z0-9 &(),.'-]{1,58}$/;

/**
 * Splits a project description into paragraph, code, header and bullet blocks.
 *
 * Blocks are blank-line separated, so adding a project means pasting plain
 * text into `data/projects.ts` — a block becomes monospace as soon as one of
 * its lines looks like a command or a tree branch, a subsection header when it
 * is a single short line without terminal punctuation, and a bulleted list
 * when every line starts with "- ".
 */
export function parseProjectDescription(description: string): DescriptionBlock[] {
  return description
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((text) => {
      const lines = text.split("\n");
      const isCode = lines.some((line) => CODE_LINE.test(line));
      if (isCode) return { type: "code", text };

      const isBulletList =
        lines.length > 1 &&
        lines.every((line) => line.trim() === "" || line.trim().startsWith("- ")) &&
        lines.some((line) => line.trim().startsWith("- "));
      if (isBulletList) return { type: "bullets", text };

      const isHeader =
        lines.length === 1 &&
        text.length > 2 &&
        text.length <= 60 &&
        !/[.!?:]$/.test(text) &&
        HEADER_LINE.test(text);
      if (isHeader) return { type: "header", text };

      return { type: "paragraph", text };
    });
}
