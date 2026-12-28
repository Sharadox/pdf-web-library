import { Text, View } from "@react-pdf/renderer";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";
import type { PdfSectionProperties } from "@sharadox/pdf-web-library/pdf-section/type";

/**
 * A titled part of a document; its heading never sits alone at the bottom of a page.
 *
 * @example
 * <PdfSection title="Payment Schedule"><Text>50% at acceptance.</Text></PdfSection>
 */
export function PdfSection({ title, children }: PdfSectionProperties) {
  return (
    <View style={{ marginBottom: PDF_STYLE.space.medium, gap: PDF_STYLE.space.small }}>
      <Text minPresenceAhead={48} style={{ fontSize: PDF_STYLE.fontSize.heading, fontWeight: 700 }}>
        {title}
      </Text>
      {children}
    </View>
  );
}
