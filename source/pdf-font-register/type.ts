/** One file of a font family: its weight and style. */
export interface PdfFontFace {
  /** A TTF or WOFF file: a path on the server, or an address. */
  source: string;
  /** 400 by default. */
  weight?: number;
  /** `normal` by default. */
  style?: "normal" | "italic";
}

/** A font family and its faces, named as pages and text refer to it (`fontFamily: "Geist"`). */
export interface PdfFontFamily {
  family: string;
  faces: readonly PdfFontFace[];
}
