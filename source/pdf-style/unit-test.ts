import { expect, test } from "vitest";
import { PDF_STYLE } from "@sharadox/pdf-web-library/pdf-style";

test("uses the email layout's palette and spacing, for paper", () => {
  expect(PDF_STYLE.color).toEqual({ text: "#000000", label: "#5E5E5E", line: "#E5E5E5", background: "#FFFFFF" });
  expect(PDF_STYLE.space).toEqual({ extraSmall: 4, small: 8, medium: 16, large: 32 });
  expect(PDF_STYLE.fontSize.body).toBeLessThan(PDF_STYLE.fontSize.title);
});
