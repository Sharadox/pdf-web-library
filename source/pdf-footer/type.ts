export interface PdfFooterProperties {
  /** The company's legal details, or the credit line. */
  text: string;
  /** The page number in the document's language: `(page, total) => "Page 1 of 2"`. Without it, no number. */
  pageLabel?: (page: number, total: number) => string;
}
