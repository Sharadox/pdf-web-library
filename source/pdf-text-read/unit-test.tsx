// @vitest-environment node
import { Document, Page, Text } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("reads each page's text, its lines joined by line breaks", async () => {
  const bytes = await renderPdf(
    <Document>
      <Page>
        <Text>First line</Text>
        <Text>Second line</Text>
      </Page>
      <Page>
        <Text>Page two</Text>
      </Page>
    </Document>,
  );
  expect(await readPdfText(bytes)).toEqual(["First line\nSecond line", "Page two"]);
});

test("refuses bytes that aren't a PDF", async () => {
  await expect(readPdfText(new TextEncoder().encode("not a pdf"))).rejects.toThrow();
});
