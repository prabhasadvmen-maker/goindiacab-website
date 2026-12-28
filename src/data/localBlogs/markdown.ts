// Converts the small markdown subset used by blog text written in code.
const inline = (s: string) =>
  s
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

const cells = (row: string) => row.split("|").slice(1, -1).map((c) => inline(c.trim()));

// The posts only use headings, paragraphs, lists and simple tables.
export function toHtml(source: string): string {
  return source
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block.split("\n");
      if (block.startsWith("### ")) {
        const [head, ...rest] = lines;
        return `<h3>${inline(head.slice(4))}</h3>` + (rest.length ? `<p>${inline(rest.join(" "))}</p>` : "");
      }
      if (block.startsWith("<figure")) return block;
      if (block.startsWith("## ")) return `<h2>${inline(block.slice(3))}</h2>`;
      if (block.startsWith("|")) {
        const [head, , ...rows] = lines;
        return (
          `<table><thead><tr>${cells(head).map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>` +
          rows.map((r) => `<tr>${cells(r).map((c) => `<td>${c}</td>`).join("")}</tr>`).join("") +
          "</tbody></table>"
        );
      }
      if (/^(- |\d+\. )/.test(block)) {
        const tag = block.startsWith("- ") ? "ul" : "ol";
        return `<${tag}>${lines.map((l) => `<li>${inline(l.replace(/^(- |\d+\. )/, ""))}</li>`).join("")}</${tag}>`;
      }
      return `<p>${inline(lines.join(" "))}</p>`;
    })
    .join("\n");
}

export function faqsOf(source: string) {
  const section = source.split("## Frequently asked questions")[1]?.split("\n## ")[0] ?? "";
  return [...section.matchAll(/^### (.+)\n(.+)$/gm)].map((m) => ({ question: m[1], answer: m[2] }));
}

