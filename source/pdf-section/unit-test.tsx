// @vitest-environment node
import { Text } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { PdfSection } from "@sharadox/pdf-web-library/pdf-section";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("titles a part of the document", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Terms" language="en">
      <PdfPage>
        <PdfSection title="Payment Schedule">
          <Text>50% at acceptance.</Text>
        </PdfSection>
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual(["Payment Schedule\n50% at acceptance."]);
});
