// @vitest-environment node
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { PdfTable } from "@sharadox/pdf-web-library/pdf-table";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("lays out a header row and the rows under it, column by column", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Lines" language="en">
      <PdfPage>
        <PdfTable
          columns={[
            { key: "item", label: "Item", width: 3 },
            { key: "quantity", label: "Quantity", align: "end" },
            { key: "total", label: "Total", align: "end" },
          ]}
          rows={[
            { item: "Sofa reupholstery", quantity: "1", total: "850,00 €" },
            { item: "Cushion", quantity: "2", total: "81,90 €" },
          ]}
        />
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual(["Item Quantity Total\nSofa reupholstery 1 850,00 €\nCushion 2 81,90 €"]);
});

test("draws an empty cell for a value a row lacks", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Lines" language="en">
      <PdfPage>
        <PdfTable
          columns={[
            { key: "a", label: "A" },
            { key: "b", label: "B", align: "center" },
          ]}
          rows={[{ a: "1" }]}
        />
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual(["A B\n1"]);
});
