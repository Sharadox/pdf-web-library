import { Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfFooterProperties } from "@sharadox/pdf-web-library/pdf-footer/type";

/**
 * The room the page number takes: its text is written only once the pages are counted, after the layout, so the
 * layout can't measure it. Its longest likely form (`pageLabel(88, 88)`, 8 being the widest digit) at a width each
 * character can't pass in the small size.
 */
const labelWidth = (pageLabel: (page: number, total: number) => string) =>
  Math.ceil(pageLabel(88, 88).length * PDF_STYLE.fontSize.small * 0.6);

/**
 * The bottom of every page: its text on the left and the page number on the right, small and grey, above a line. A
 * long text wraps in the room the page number leaves it, never under it. Put it first in the `PdfPage`: it repeats on each page the content flows onto.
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
      <Text style={{ flex: 1 }}>{text}</Text>
      {pageLabel && (
        <Text
          style={{
            flexShrink: 0,
            width: labelWidth(pageLabel),
            marginLeft: PDF_STYLE.space.medium,
            textAlign: "right",
          }}
          render={({ pageNumber, totalPages }) => pageLabel(pageNumber, totalPages)}
        />
      )}
    </View>
  );
}
