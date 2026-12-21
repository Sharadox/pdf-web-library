import { Font } from "@react-pdf/renderer";
import type { PdfFontFamily } from "@sharadox/pdf-web-library/pdf-font-register/type";

const registered = new Set<string>();

/**
 * Registers the caller's fonts for every PDF (the brand's body face and display face), once per family however often
 * it is called, so a module can call it before each render. Without it, PDFs use the standard Helvetica. Only the
 * characters used are embedded.
 *
 * @example
 * registerPdfFonts([{ family: "Geist", faces: [{ source: geistRegular }, { source: geistBold, weight: 700 }] }]);
 */
export function registerPdfFonts(families: readonly PdfFontFamily[]): void {
  for (const { family, faces } of families) {
    if (registered.has(family)) continue;
    Font.register({
      family,
      fonts: faces.map(({ source, weight = 400, style = "normal" }) => ({
        src: source,
        fontWeight: weight,
        fontStyle: style,
      })),
    });
    registered.add(family);
  }
}
