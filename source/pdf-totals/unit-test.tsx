// @vitest-environment node
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { PdfTotals } from "@sharadox/pdf-web-library/pdf-totals";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("lists labelled amounts, the last one emphasized", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Totals" language="en">
      <PdfPage>
        <PdfTotals
          rows={[
            { label: "Net", value: "719,75 €" },
            { label: "VAT 23%", value: "165,55 €" },
            { label: "Total", value: "885,30 €", emphasis: true },
          ]}
        />
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual(["Net 719,75 €\nVAT 23% 165,55 €\nTotal 885,30 €"]);
  expect(new TextDecoder("latin1").decode(bytes)).toContain("/BaseFont /Helvetica-Bold");
});
