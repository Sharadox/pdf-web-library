// @vitest-environment node
import { Text } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfFooter } from "@sharadox/pdf-web-library/pdf-footer";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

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
