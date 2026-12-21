// @vitest-environment node
import { Text } from "@react-pdf/renderer";
import { getDocument } from "pdfjs-dist/legacy/build/pdf.mjs";
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";

test("writes the document's title, author, subject and language into the PDF", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Orçamento 2026-0001" author="Example, Lda." subject="Quotation" language="pt-PT">
      <PdfPage>
        <Text>Olá</Text>
      </PdfPage>
    </PdfDocument>,
  );
  const task = getDocument({ data: bytes });
  const { info } = await (await task.promise).getMetadata();
  expect(info).toMatchObject({
    Title: "Orçamento 2026-0001",
    Author: "Example, Lda.",
    Subject: "Quotation",
    Language: "pt-PT",
  });
  await task.destroy();
});
