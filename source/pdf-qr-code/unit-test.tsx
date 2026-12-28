// @vitest-environment node
import { expect, test } from "vitest";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { PdfQrCode } from "@sharadox/pdf-web-library/pdf-qr-code";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

test("draws a QR code's path as vectors on a white square, with its caption", async () => {
  const bytes = await renderPdf(
    <PdfDocument title="Pay" language="en">
      <PdfPage>
        <PdfQrCode drawing={{ size: 10, path: "M4 4h1v1h-1zM5 5h1v1h-1z" }} caption="example.com/pay/123" />
        <PdfQrCode drawing={{ size: 10, path: "M4 4h1v1h-1z" }} width={48} />
      </PdfPage>
    </PdfDocument>,
  );
  expect(await readPdfText(bytes)).toEqual(["example.com/pay/123"]);
});
