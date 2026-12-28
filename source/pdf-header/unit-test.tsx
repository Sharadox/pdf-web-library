// @vitest-environment node
import { Text } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfHeader } from "@sharadox/pdf-web-library/pdf-header";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("puts the logo beside the title and its details", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Quotation" language="en">
      <PdfPage>
        <PdfHeader
          logo={<Text>LOGO</Text>}
          title="Quotation 2026-0001"
          details={["Issued 21/12/2026", "Valid until 20/01/2027"]}
        />
        <PdfHeader title="Without a Logo" />
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual([
    "LOGO\nQuotation 2026-0001\nIssued 21/12/2026\nValid until 20/01/2027\nWithout a Logo",
  ]);
});
