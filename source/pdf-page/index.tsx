import { Page } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfPageProperties } from "@sharadox/pdf-web-library/pdf-page/type";

/**
 * A page, A4 by default, its content flowing onto as many pages as it needs, in the body text's font, size and color.
 * (No line height on the page: @react-pdf/renderer 4.9 then drops text drawn with `render`, such as page numbers.) Room is left at the bottom for a `PdfFooter`.
 *
 * @example
 * <PdfPage fontFamily="Geist">
 *   <PdfHeader title="Quotation 2026-0001" />
 * </PdfPage>
 */
export function PdfPage({
  size = "A4",
  margin = PDF_STYLE.space.large,
  fontFamily = "Helvetica",
  children,
}: PdfPageProperties) {
  return (
    <Page
      size={size}
      wrap
      style={{
        padding: margin,
        paddingBottom: margin * 2,
        fontFamily,
        fontSize: PDF_STYLE.fontSize.body,
        color: PDF_STYLE.color.text,
        backgroundColor: PDF_STYLE.color.background,
      }}
    >
      {children}
    </Page>
  );
}
