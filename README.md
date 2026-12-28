# @sharadox/pdf-web-library

PDF documents from React, rendered on the server: quotations, payment requests, labels, workshop sheets…

- **Blocks** in the email layout's palette and spacing (black text, grey labels, light lines, 4/8/16/32): `PdfDocument`, `PdfPage`, `PdfHeader`, `PdfFooter` (with page numbers), `PdfSection`, `PdfFieldList`, `PdfTable`, `PdfTotals` and `PdfQrCode`. Mix them with `@react-pdf/renderer`'s own `Text`, `View`, `Image` and `Svg`.
- **Your fonts:** `registerPdfFonts` takes the brand's TTF or WOFF files (only the characters used are embedded); without it, Helvetica.
- **Bytes on the server:** `renderPdf` gives a `Uint8Array` (pure JavaScript: it runs on Vercel functions), `hashPdf` its SHA-256 to prove later the stored file is the one sent, and `readPdfText` reads its text back, for tests and checks.

Every text is passed in, already written in the reader's language (amounts formatted, dates written): the blocks know no words.

## Install

```sh
pnpm add @sharadox/pdf-web-library
```

Needs React 19, on Node (the server). For QR codes, `@sharadox/qr-code-web-library` makes the drawing.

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

## API

Every import is `@sharadox/pdf-web-library/<path>`; types are in `<path>/type`.

| Import              | Export                                                                                                                                                                            |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pdf-render`        | `renderPdf(document)` → `Promise<Uint8Array>`; keeps words whole (no English hyphenation)                                                                                         |
| `pdf-hash`          | `hashPdf(bytes)` → the SHA-256 in hexadecimal                                                                                                                                     |
| `pdf-text-read`     | `readPdfText(bytes)` → `Promise<string[]>`, one string per page: lines top to bottom, runs on a line joined (a space where there is a gap, as between table cells)                |
| `pdf-font-register` | `registerPdfFonts(families)`: once per family; `PdfFontFamily` (`family`, `faces`) and `PdfFontFace` (`source`, `weight` 400, `style` `normal`) in type                           |
| `pdf-style`         | `PDF_STYLE`: `color` (`text` #000000, `label` #5E5E5E, `line` #E5E5E5, `background` #FFFFFF), `space` (4, 8, 16, 32), `fontSize` (`small` 8, `body` 10, `heading` 12, `title` 18) |
| `pdf-document`      | `<PdfDocument title language author? subject?>`: the metadata PDF readers and screen readers use                                                                                  |
| `pdf-page`          | `<PdfPage size? margin? fontFamily?>`: A4, 32 pt margins and Helvetica by default; `size` a standard name or `[width, height]` in points (62 × 29 mm labels: `[175.75, 82.2]`)    |
| `pdf-header`        | `<PdfHeader logo? title details? />`                                                                                                                                              |
| `pdf-footer`        | `<PdfFooter text pageLabel? />`: on every page; `pageLabel(page, total)` writes the page number in the document's language; a long text wraps beside it. Put it first in the page |
| `pdf-section`       | `<PdfSection title>`: its heading never alone at a page's bottom                                                                                                                  |
| `pdf-field-list`    | `<PdfFieldList fields={[{ label, value }]} />`: side by side, each value under its label                                                                                          |
| `pdf-table`         | `<PdfTable columns={[{ key, label, width?, align?: "start" \| "center" \| "end" }]} rows={[{ [key]: text }]} />`: the header repeats on each page, a row never splits             |
| `pdf-totals`        | `<PdfTotals rows={[{ label, value, emphasis? }]} />`: on the right, emphasized rows bold                                                                                          |
| `pdf-qr-code`       | `<PdfQrCode drawing={{ size, path }} width? caption? />`: vectors on a white square, 96 pt by default; `drawQrCodePath` from `@sharadox/qr-code-web-library` makes the drawing    |

Known limit: `@react-pdf/renderer` 4.9 drops text drawn with `render` (page numbers) under a page-wide `lineHeight`, so `PdfPage` sets none; set it on your own `Text` where you want it.

## Develop

`pnpm verify` runs formatting, lint, type-check, tests with 100% coverage and the build. Tests render real PDFs and read their text back. Branches follow `<feature>.development` → `development` → `index`, and releases are `v<version>` tags on `index`.

## License

Licença de Código Aberto Sharadox (Sharadox Open Source License), versão 0.3.0. See [LICENSE.md](LICENSE.md): the [Portuguese text](source/license/portuguese.md) is the binding one, the [English translation](source/license/english.md) is for convenience. It uses [@react-pdf/renderer](https://github.com/diegomura/react-pdf) (MIT) and [pdf.js](https://github.com/mozilla/pdf.js) (Apache 2.0); the tests use [Geist](https://github.com/vercel/geist-font) (SIL Open Font License).
