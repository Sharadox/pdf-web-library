import type { ReactNode } from "react";

export interface PdfDocumentProperties {
  /** The document's title, shown by PDF readers ("Quotation 2026-0001"). */
  title: string;
  /** The page's language as a BCP 47 tag ("pt-PT"), for screen readers. */
  language: string;
  /** The company that issues it. */
  author?: string;
  subject?: string;
  /** `PdfPage`s. */
  children: ReactNode;
}
