// @vitest-environment node
import { Text } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfFooter } from "@sharadox/pdf-web-library/pdf-footer";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";
import { fileURLToPath } from "node:url";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";

const STANDARD_FONTS = fileURLToPath(
  new URL("../../standard_fonts/", import.meta.resolve("pdfjs-dist/legacy/build/pdf.mjs")),
);

/** Each text run of a PDF's first page with its box (x from the left, y from the bottom), as pdf.js reads it. */
async function readRuns(bytes: Uint8Array) {
  const task = getDocument({ data: bytes.slice(), standardFontDataUrl: STANDARD_FONTS, useSystemFonts: false });
  const page = await (await task.promise).getPage(1);
  const content = await page.getTextContent();
  const runs = content.items.flatMap((item) =>
    "str" in item && item.str.trim()
      ? [{ text: item.str, x: item.transform[4] as number, y: item.transform[5] as number, width: item.width }]
      : [],
  );
  await task.destroy();
  return runs;
}

test("repeats on every page with its text and the page number in the caller's words", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Long" language="en">
      <PdfPage>
        <PdfFooter text="Example, Lda. · NIF 500000000" pageLabel={(page, total) => `Page ${page} of ${total}`} />
        <Text>One</Text>
        <Text break>Two</Text>
      </PdfPage>
    </PdfDocument>,
  );
  const pages = await readPdfText(bytes);
  expect(pages).toHaveLength(2);
  expect(pages[0]).toContain("Example, Lda. · NIF 500000000");
  expect(pages[0]).toContain("Page 1 of 2");
  expect(pages[1]).toContain("Page 2 of 2");
});

test("may have only its text", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Short" language="en">
      <PdfPage>
        <PdfFooter text="Website by Sharadox" />
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual(["Website by Sharadox"]);
});

test("wraps a long text beside the page label, never under it", async () => {
  const text =
    "Example Company, Unipessoal Lda. · Registered office Rua de Exemplo 1, 8135-000 Almancil · NIF 500000000 · Registered at the commercial registry of Loulé · Share capital 5.000,00 €";
  const bytes = await renderPdf(
    <PdfDocument title="Long footer" language="en">
      <PdfPage>
        <PdfFooter text={text} pageLabel={(page, total) => `Page ${page} of ${total}`} />
      </PdfPage>
    </PdfDocument>,
  );
  const runs = await readRuns(bytes);
  const label = runs.find((run) => run.text === "Page 1 of 1")!;
  const lines = runs.filter((run) => run !== label);
  expect(lines.length).toBeGreaterThan(1);
  for (const line of lines) expect(line.x + line.width).toBeLessThan(label.x);
  expect(lines.map((line) => line.text).join(" ")).toBe(text);
});
