import type { ReactNode } from "react";

export interface PdfSectionProperties {
  /** The part's heading ("Payment Schedule"). */
  title: string;
  children: ReactNode;
}
