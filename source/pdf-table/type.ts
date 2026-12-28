/** A table column: its key in each row, its label, its share of the width and its alignment. */
export interface PdfTableColumn {
  key: string;
  label: string;
  /** Its share of the table's width, against the others'; 1 by default. */
  width?: number;
  /** `start` by default; amounts and quantities read best at the `end`. */
  align?: "start" | "center" | "end";
}

export interface PdfTableProperties {
  columns: readonly PdfTableColumn[];
  /** One record per row, its values already written (formatted amounts, dates). */
  rows: readonly Readonly<Record<string, string>>[];
}
