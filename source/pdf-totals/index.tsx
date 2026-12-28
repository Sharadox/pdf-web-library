import { Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfTotalsProperties } from "@sharadox/pdf-web-library/pdf-totals/type";

/**
 * The totals under a table, on the right: label and amount per row, the emphasized ones bold and larger above a line.
 *
 * @example
 * <PdfTotals rows={[{ label: "VAT 23%", value: "165,55 €" }, { label: "Total", value: "885,30 €", emphasis: true }]} />
 */
export function PdfTotals({ rows }: PdfTotalsProperties) {
  return (
    <View wrap={false} style={{ alignSelf: "flex-end", width: "50%", marginBottom: PDF_STYLE.space.medium }}>
      {rows.map(({ label, value, emphasis }) => (
        <View
          key={label}
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            paddingVertical: PDF_STYLE.space.extraSmall,
            ...(emphasis
              ? {
                  fontWeight: 700,
                  fontSize: PDF_STYLE.fontSize.heading,
                  borderTopWidth: 1,
                  borderTopColor: PDF_STYLE.color.text,
                }
              : {}),
          }}
        >
          <Text style={emphasis ? {} : { color: PDF_STYLE.color.label }}>{label}</Text>
          <Text>{value}</Text>
        </View>
      ))}
    </View>
  );
}
