// @vitest-environment node
import { Document, Font, Page, Text } from "@react-pdf/renderer";
import { expect, test, vi } from "vitest";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("renders a React document to the bytes of a PDF, on the server", async () => {
  const bytes = await renderPdf(
    <Document>
      <Page>
        <Text>Quotation 2026-0001</Text>
      </Page>
    </Document>,
  );
  expect(bytes).toBeInstanceOf(Uint8Array);
  expect(new TextDecoder().decode(bytes.subarray(0, 5))).toBe("%PDF-");
  expect(await readPdfText(bytes)).toEqual(["Quotation 2026-0001"]);
});

test("keeps words whole instead of breaking them with English hyphenation", async () => {
  const hyphenate = vi.spyOn(Font, "registerHyphenationCallback");
  await renderPdf(
    <Document>
      <Page>
        <Text>estofador</Text>
      </Page>
    </Document>,
  );
  const callback = hyphenate.mock.calls.at(-1)![0];
  expect(callback("estofador", undefined as never)).toEqual(["estofador"]);
});
