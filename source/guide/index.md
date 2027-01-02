PDF documents from React, rendered on the server: quotations, payment requests, labels, workshop sheets…

- **Blocks** in the email layout's palette and spacing (black text, grey labels, light lines, 4/8/16/32): `PdfDocument`, `PdfPage`, `PdfHeader`, `PdfFooter` (with page numbers), `PdfSection`, `PdfFieldList`, `PdfTable`, `PdfTotals` and `PdfQrCode`. Mix them with `@react-pdf/renderer`'s own `Text`, `View`, `Image` and `Svg`.
- **Your fonts:** `registerPdfFonts` takes the brand's TTF or WOFF files (only the characters used are embedded); without it, Helvetica.
- **Bytes on the server:** `renderPdf` gives a `Uint8Array` (pure JavaScript: it runs on Vercel functions), `hashPdf` its SHA-256 to prove later the stored file is the one sent, and `readPdfText` reads its text back, for tests and checks.

Every text is passed in, already written in the reader's language (amounts formatted, dates written): the blocks know no words.

## Example

```tsx
import { Image, Text } from "@react-pdf/renderer";
import { registerPdfFonts } from "@sharadox/pdf-web-library/pdf-font-register";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { hashPdf } from "@sharadox/pdf-web-library/pdf-hash";
import { PdfDocument } from "@sharadox/pdf-web-library/pdf-document";
import { PdfPage } from "@sharadox/pdf-web-library/pdf-page";
import { PdfHeader } from "@sharadox/pdf-web-library/pdf-header";
import { PdfFooter } from "@sharadox/pdf-web-library/pdf-footer";
import { PdfFieldList } from "@sharadox/pdf-web-library/pdf-field-list";
import { PdfTable } from "@sharadox/pdf-web-library/pdf-table";
import { PdfTotals } from "@sharadox/pdf-web-library/pdf-totals";
import { PdfSection } from "@sharadox/pdf-web-library/pdf-section";
import { PdfQrCode } from "@sharadox/pdf-web-library/pdf-qr-code";
import { createQrCodeMatrix } from "@sharadox/qr-code-web-library/qr-code-matrix";
import { drawQrCodePath } from "@sharadox/qr-code-web-library/qr-code-path";

registerPdfFonts([{ family: "Geist", faces: [{ source: geistRegular }, { source: geistBold, weight: 700 }] }]);

const bytes = await renderPdf(
  <PdfDocument title="Orçamento 2026-0001" language="pt-PT" author="Example, Lda.">
    <PdfPage fontFamily="Geist">
      <PdfFooter text="Example, Lda. · NIF 500000000" pageLabel={(page, total) => `Página ${page} de ${total}`} />
      <PdfHeader
        logo={<Image src={logo} style={{ height: 28 }} />}
        title="Orçamento 2026-0001"
        details={["Emitido a 21/12/2026"]}
      />
      <PdfFieldList fields={[{ label: "Cliente", value: "Ana Silva" }]} />
      <PdfTable
        columns={[
          { key: "item", label: "Artigo", width: 3 },
          { key: "quantity", label: "Quantidade", align: "end" },
          { key: "total", label: "Total", align: "end" },
        ]}
        rows={[{ item: "Estofo de sofá", quantity: "1", total: "807,50 €" }]}
      />
      <PdfTotals
        rows={[
          { label: "IVA 23%", value: "151,00 €" },
          { label: "Total", value: "807,50 €", emphasis: true },
        ]}
      />
      <PdfSection title="Pagamento">
        <Text>50% na aceitação, 50% antes da entrega.</Text>
        <PdfQrCode drawing={drawQrCodePath(createQrCodeMatrix(address))} caption={address} />
      </PdfSection>
    </PdfPage>
  </PdfDocument>,
);
const sha256 = hashPdf(bytes);
```
