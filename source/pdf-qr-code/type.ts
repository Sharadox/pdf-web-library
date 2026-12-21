/** A QR code drawn as one SVG path in a `size` × `size` square: qr-code-web-library's `drawQrCodePath` gives it. */
export interface PdfQrCodeDrawing {
  size: number;
  path: string;
}

export interface PdfQrCodeProperties {
  drawing: PdfQrCodeDrawing;
  /** Its width and height in points; 96 (about 34 mm) by default, which phones read from a printed page. */
  width?: number;
  /** A line under it, such as the address it holds, for people without a camera. */
  caption?: string;
}
