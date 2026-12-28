import { Path, Rect, Svg, Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfQrCodeProperties } from "@sharadox/pdf-web-library/pdf-qr-code/type";

/**
 * A QR code in a PDF, drawn as vectors (sharp at any print size): black modules on a white square with its quiet
 * zone, and an optional caption under it. It takes the drawing rather than the text, so any encoder works;
 * `drawQrCodePath(createQrCodeMatrix(text))` from `@sharadox/qr-code-web-library` makes it.
 *
 * @example
 * <PdfQrCode drawing={drawQrCodePath(createQrCodeMatrix(address))} caption={address} />
 */
export function PdfQrCode({ drawing: { size, path }, width = 96, caption }: PdfQrCodeProperties) {
  return (
    <View wrap={false} style={{ alignItems: "center", gap: PDF_STYLE.space.extraSmall, width }}>
      <Svg viewBox={`0 0 ${size} ${size}`} width={width} height={width}>
        <Rect x={0} y={0} width={size} height={size} fill="#FFFFFF" />
        <Path d={path} fill="#000000" />
      </Svg>
      {caption && <Text style={{ fontSize: PDF_STYLE.fontSize.small, color: PDF_STYLE.color.label }}>{caption}</Text>}
    </View>
  );
}
