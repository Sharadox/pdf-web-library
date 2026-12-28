import { Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfFieldListProperties } from "@sharadox/pdf-web-library/pdf-field-list/type";

/**
 * Labelled values side by side, wrapping to new rows: each value under its small grey label (the client, the company's
 * legal details, a payment's reference).
 *
 * @example
 * <PdfFieldList fields={[{ label: "Client", value: "Ana Silva" }, { label: "Tax Number", value: "123456789" }]} />
 */
export function PdfFieldList({ fields }: PdfFieldListProperties) {
  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        gap: PDF_STYLE.space.medium,
        marginBottom: PDF_STYLE.space.medium,
      }}
    >
      {fields.map(({ label, value }) => (
        <View key={label} style={{ minWidth: 120, gap: 2 }}>
          <Text style={{ fontSize: PDF_STYLE.fontSize.small, color: PDF_STYLE.color.label }}>{label}</Text>
          <Text>{value}</Text>
        </View>
      ))}
    </View>
  );
}
