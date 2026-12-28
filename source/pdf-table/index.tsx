import { Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfTableColumn, PdfTableProperties } from "@sharadox/pdf-web-library/pdf-table/type";

const ALIGN = { start: "left", center: "center", end: "right" } as const;

/**
 * A table: a header row of grey labels, then the rows, a light line under each. A row is never split across pages,
 * and the header repeats on each page the table flows onto.
 *
 * @example
 * <PdfTable
 *   columns={[{ key: "item", label: "Item", width: 3 }, { key: "total", label: "Total", align: "end" }]}
 *   rows={[{ item: "Sofa reupholstery", total: "850,00 €" }]}
 * />
 */
export function PdfTable({ columns, rows }: PdfTableProperties) {
  const cell = ({ width = 1, align = "start" }: PdfTableColumn) => ({ flex: width, textAlign: ALIGN[align] });
  const row = {
    flexDirection: "row" as const,
    gap: PDF_STYLE.space.small,
    paddingVertical: PDF_STYLE.space.small,
    borderBottomWidth: 1,
    borderBottomColor: PDF_STYLE.color.line,
  };
  return (
    <View style={{ marginBottom: PDF_STYLE.space.medium }}>
      <View fixed style={{ ...row, color: PDF_STYLE.color.label, fontSize: PDF_STYLE.fontSize.small }}>
        {columns.map((column) => (
          <Text key={column.key} style={cell(column)}>
            {column.label}
          </Text>
        ))}
      </View>
      {rows.map((values, index) => (
        <View key={index} wrap={false} style={row}>
          {columns.map((column) => (
            <Text key={column.key} style={cell(column)}>
              {values[column.key] ?? ""}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}
