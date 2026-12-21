import { Document } from "@react-pdf/renderer";
import type { PdfDocumentProperties } from "@sharadox/pdf-web-library/pdf-document/type";

/**
 * A PDF with its title, language, author and subject written in, holding `PdfPage`s; render it with `renderPdf`.
 *
 * @example
 * <PdfDocument title="Orçamento 2026-0001" language="pt-PT" author="Example, Lda.">
 *   <PdfPage>…</PdfPage>
 * </PdfDocument>
 */
export function PdfDocument({ title, language, author, subject, children }: PdfDocumentProperties) {
  return (
    <Document title={title} language={language} author={author} subject={subject} creator={author} producer={author}>
      {children}
    </Document>
  );
}
