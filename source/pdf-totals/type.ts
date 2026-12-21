/** A labelled amount, already written ("885,30 €"). */
export interface PdfTotalRow {
  label: string;
  value: string;
  /** Bold and larger: the amount to pay. */
  emphasis?: boolean;
}

export interface PdfTotalsProperties {
  rows: readonly PdfTotalRow[];
}
