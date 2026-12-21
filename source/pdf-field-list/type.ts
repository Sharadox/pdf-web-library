/** A label and its value ("Client", "Ana Silva"). */
export interface PdfField {
  label: string;
  value: string;
}

export interface PdfFieldListProperties {
  fields: readonly PdfField[];
}
