import type { ReactNode } from "react";

export interface PdfPageProperties {
  /** `A4` by default; any standard name, or `[width, height]` in points (a 62 × 29 mm label is `[175.75, 82.2]`). */
  size?: "A4" | "A5" | "LETTER" | [number, number];
  /** The space around the content, in points; 32 by default (a footer sits in the bottom one). */
  margin?: number;
  /** A family registered with `registerPdfFonts`, or a standard one; `Helvetica` by default. */
  fontFamily?: string;
  children: ReactNode;
}
