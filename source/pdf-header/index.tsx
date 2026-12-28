import { Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfHeaderProperties } from "@sharadox/pdf-web-library/pdf-header/type";

/**
 * The top of a document: the logo on the left, the title and its details on the right, a line under them.
 *
 * @example
 * <PdfHeader logo={<Image src={logo} style={{ height: 28 }} />} title="Quotation 2026-0001" details={["Issued 21/12/2026"]} />
 */
export function PdfHeader({ logo, title, details = [] }: PdfHeaderProperties) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: logo ? "space-between" : "flex-end",
        alignItems: "flex-start",
        paddingBottom: PDF_STYLE.space.medium,
        marginBottom: PDF_STYLE.space.medium,
        borderBottomWidth: 1,
        borderBottomColor: PDF_STYLE.color.line,
      }}
    >
      {logo && <View>{logo}</View>}
      <View style={{ alignItems: "flex-end", gap: PDF_STYLE.space.extraSmall }}>
        <Text style={{ fontSize: PDF_STYLE.fontSize.title, fontWeight: 700 }}>{title}</Text>
        {details.map((detail, index) => (
          <Text key={index} style={{ color: PDF_STYLE.color.label }}>
            {detail}
          </Text>
        ))}
      </View>
    </View>
  );
}
