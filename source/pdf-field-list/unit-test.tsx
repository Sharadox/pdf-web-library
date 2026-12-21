// @vitest-environment node
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfFieldList } from "@sharadox/pdf-web-library/pdf-field-list";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("lists labels and their values, side by side, each value under its label", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Client" language="en">
      <PdfPage>
        <PdfFieldList
          fields={[
            { label: "Client", value: "Ana Silva" },
            { label: "Tax Number", value: "123456789" },
          ]}
        />
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual(["Client Tax Number\nAna Silva 123456789"]);
});
