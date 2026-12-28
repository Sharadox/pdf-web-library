import { fileURLToPath } from "node:url";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

/** pdf.js's own copies of the standard fonts, so it reads documents that use them without asking the system. */
const STANDARD_FONTS = fileURLToPath(
  new URL("../../standard_fonts/", import.meta.resolve("pdfjs-dist/legacy/build/pdf.mjs")),
);

interface Run {
  text: string;
  x: number;
  y: number;
  width: number;
}

/**
 * Reads the text of each page of a PDF, top to bottom: the runs on one line joined (with a space where there is a gap
 * between them, as between table cells), the lines by line breaks. For tests and checks: does the quotation's PDF
 * show its total?
 *
 * @example
 * const [first] = await readPdfText(bytes);
 * expect(first).toContain("Total 885,30 €");
 */
export async function readPdfText(bytes: Uint8Array): Promise<string[]> {
  const task = getDocument({
    data: bytes.slice(),
    standardFontDataUrl: STANDARD_FONTS,
    useSystemFonts: false,
  });
  const pdf = await task.promise;
  const pages: string[] = [];
  for (let number = 1; number <= pdf.numPages; number++) {
    const content = await (await pdf.getPage(number)).getTextContent();
    const runs: Run[] = content.items.flatMap((item) =>
      "str" in item && item.str.trim()
        ? [
            {
              text: item.str,
              x: item.transform[4] as number,
              y: Math.round(item.transform[5] as number),
              width: item.width,
            },
          ]
        : [],
    );
    const lines = new Map<number, Run[]>();
    for (const run of runs) lines.set(run.y, [...(lines.get(run.y) ?? []), run]);
    pages.push(
      [...lines.entries()]
        .sort(([one], [other]) => other - one)
        .map(([, line]) =>
          line
            .sort((one, other) => one.x - other.x)
            .reduce((text, run, index) => {
              const previous = line[index - 1];
              return text + (previous && run.x - (previous.x + previous.width) > 0.5 ? " " : "") + run.text;
            }, ""),
        )
        .join("\n"),
    );
  }
  await task.destroy();
  return pages;
}
