import { Font, renderToBuffer } from "@react-pdf/renderer";
import type { ReactElement } from "react";
import type { DocumentProps } from "@react-pdf/renderer";

/**
 * Renders a React PDF document (a `PdfDocument`, or `@react-pdf/renderer`'s own `Document`) to the bytes of a PDF, on
 * the server (pure JavaScript, so it runs on Vercel functions). Words are kept whole: no English hyphenation breaking
 * Portuguese words across lines.
 *
 * @example
 * const bytes = await renderPdf(<QuotationDocument quotation={quotation} />);
 */
export async function renderPdf(document: ReactElement<DocumentProps>): Promise<Uint8Array> {
  Font.registerHyphenationCallback((word) => [word]);
  return new Uint8Array(await renderToBuffer(document));
}
