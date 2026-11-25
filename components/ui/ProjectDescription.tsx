import { parseProjectDescription } from "@/lib/project-description";

/**
 * Renders a project's `description`: paragraph text keeps its line breaks,
 * directory trees and shell command blocks come out in a monospace
 * `<pre><code>` styled with the site's `.code-block` primitive, subsection
 * headers render as themed eyebrow headings, and bulleted blocks render inside
 * a subtle `.surface` card for prominence.
 */
export function ProjectDescription({ text }: { text: string }) {
  return (
    <div className="space-y-5">
      {parseProjectDescription(text).map((block, i) => {
        if (block.type === "code") {
          return (
            <pre
              key={`${block.type}-${i}`}
              className="code-block overflow-x-auto p-4 text-xs leading-relaxed md:p-5"
            >
              <code className="font-mono">{block.text}</code>
            </pre>
          );
        }

        if (block.type === "header") {
          return (
            <p
              key={`${block.type}-${i}`}
              className="eyebrow text-xs font-bold uppercase tracking-[0.18em] mb-2"
            >
              {block.text}
            </p>
          );
        }

        if (block.type === "bullets") {
          return (
            <div key={`${block.type}-${i}`} className="surface rounded-2xl p-5 md:p-6">
              <ul className="mt-2 space-y-1.5">
                {block.text
                  .split("\n")
                  .map((line, j) => {
                    const item = line.trim();
                    if (!item) return null;
                    return (
                      <li key={j} className="flex gap-2 text-sm leading-relaxed opacity-80">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        {item.slice(2)}
                      </li>
                    );
                  })}
              </ul>
            </div>
          );
        }

        return (
          <p
            key={`${block.type}-${i}`}
            className="whitespace-pre-line text-base leading-relaxed opacity-80"
          >
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
