// @vitest-environment node
import { Text } from "@react-pdf/renderer";
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("is an A4 page by default, or any size, with the body text in the given font", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Labels" language="en">
      <PdfPage>
        <Text>A4</Text>
      </PdfPage>
      <PdfPage size={[175.75, 82.2]} margin={4} fontFamily="Courier">
        <Text>Label</Text>
      </PdfPage>
    </PdfDocument>,
  );
  const raw = new TextDecoder("latin1").decode(bytes);
  expect(raw).toMatch(/\/MediaBox \[0 0 595\.28\d* 841\.89\d*\]/);
  expect(raw).toMatch(/\/MediaBox \[0 0 175\.75 82\.(2|199)\d*\]/);
  expect(raw).toContain("/BaseFont /Courier");
  expect(await readPdfText(bytes)).toEqual(["A4", "Label"]);
});
