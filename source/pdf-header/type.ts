import type { ReactNode } from "react";

export interface PdfHeaderProperties {
  /** The company's logo (an `Image` or an `Svg`), on the left. */
  logo?: ReactNode;
  /** What the document is ("Quotation 2026-0001"). */
  title: string;
  /** Lines under the title, in the labels' grey (dates, a reference). */
  details?: readonly string[];
}
