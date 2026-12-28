/**
 * The PDFs' palette, spacing and sizes (in points): the email layout's, for paper, so a client's documents and emails
 * look alike. Black text, grey labels, light lines, white paper.
 *
 * @example
 * <Text style={{ color: PDF_STYLE.color.label, fontSize: PDF_STYLE.fontSize.small }}>Valid Until</Text>
 */
export const PDF_STYLE = {
  color: { text: "#000000", label: "#5E5E5E", line: "#E5E5E5", background: "#FFFFFF" },
  space: { extraSmall: 4, small: 8, medium: 16, large: 32 },
  fontSize: { small: 8, body: 10, heading: 12, title: 18 },
} as const;
