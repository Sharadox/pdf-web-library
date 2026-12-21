import { Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfFooterProperties } from "@sharadox/pdf-web-library/pdf-footer/type";

/**
 * The bottom of every page: its text on the left and the page number on the right, small and grey, above a line. Put
 * it first in the `PdfPage`: it repeats on each page the content flows onto.
 *
 * @example
 * <PdfFooter text="Example, Lda. · NIF 500000000" pageLabel={(page, total) => `Page ${page} of ${total}`} />
 */
export function PdfFooter({ text, pageLabel }: PdfFooterProperties) {
  return (
    <View
      fixed
      style={{
        position: "absolute",
        bottom: PDF_STYLE.space.medium,
        left: PDF_STYLE.space.large,
        right: PDF_STYLE.space.large,
        flexDirection: "row",
        justifyContent: "space-between",
        paddingTop: PDF_STYLE.space.small,
        borderTopWidth: 1,
        borderTopColor: PDF_STYLE.color.line,
        fontSize: PDF_STYLE.fontSize.small,
        color: PDF_STYLE.color.label,
      }}
    >
      <Text>{text}</Text>
      {pageLabel && <Text render={({ pageNumber, totalPages }) => pageLabel(pageNumber, totalPages)} />}
    </View>
  );
}
