import React from "react";

function renderInline(text: string): React.ReactNode[] {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded bg-zinc-200/80 dark:bg-zinc-800/90 px-1.5 py-0.5 font-mono text-[0.85em] text-emerald-700 dark:text-emerald-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-zinc-900 dark:text-zinc-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export function MarkdownView({ content }: { content: string }) {
  const blocks = content.split(/```([\s\S]*?)```/g);

  return (
    <div className="space-y-4 text-zinc-700 dark:text-zinc-300 leading-relaxed">
      {blocks.map((block, blockIdx) => {
        if (blockIdx % 2 === 1) {
          const lines = block.split("\n");
          const lang = lines[0]?.trim() || "";
          const code = (lang && !lang.includes(" ") ? lines.slice(1) : lines).join("\n").trim();
          return (
            <div
              key={blockIdx}
              className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-950 text-zinc-100"
            >
              {lang && !lang.includes(" ") && (
                <div className="border-b border-zinc-800 px-4 py-1.5 font-mono text-xs text-zinc-400">
                  {lang}
                </div>
              )}
              <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm leading-6">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        const lines = block.split("\n");
        const elements: React.ReactNode[] = [];
        let listItems: string[] = [];

        const flushList = (keyPrefix: number) => {
          if (listItems.length > 0) {
            elements.push(
              <ul key={`ul-${blockIdx}-${keyPrefix}`} className="list-disc pl-6 space-y-1.5">
                {listItems.map((item, i) => (
                  <li key={i}>{renderInline(item)}</li>
                ))}
              </ul>
            );
            listItems = [];
          }
        };

        lines.forEach((rawLine, idx) => {
          const line = rawLine.trim();
          if (!line) {
            flushList(idx);
            return;
          }
          if (line.startsWith("### ")) {
            flushList(idx);
            elements.push(
              <h3 key={`h3-${idx}`} className="pt-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {renderInline(line.slice(4))}
              </h3>
            );
          } else if (line.startsWith("## ")) {
            flushList(idx);
            elements.push(
              <h2 key={`h2-${idx}`} className="pt-4 text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50">
                {renderInline(line.slice(3))}
              </h2>
            );
          } else if (line.startsWith("# ")) {
            flushList(idx);
            elements.push(
              <h1 key={`h1-${idx}`} className="pt-4 text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50">
                {renderInline(line.slice(2))}
              </h1>
            );
          } else if (line.startsWith("- ") || /^\d+\.\s/.test(line)) {
            listItems.push(line.replace(/^(-\s+|\d+\.\s+)/, ""));
          } else {
            flushList(idx);
            elements.push(<p key={`p-${idx}`}>{renderInline(line)}</p>);
          }
        });
        flushList(lines.length);

        return <React.Fragment key={blockIdx}>{elements}</React.Fragment>;
      })}
    </div>
  );
}
