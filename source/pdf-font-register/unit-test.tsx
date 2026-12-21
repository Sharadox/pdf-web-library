// @vitest-environment node
import { fileURLToPath } from "node:url";
import { Document, Font, Page, Text } from "@react-pdf/renderer";
import { expect, test, vi } from "vitest";
import { registerPdfFonts } from "@sharadox/pdf-web-library/pdf-font-register";
import { renderPdf } from "@sharadox/pdf-web-library/pdf-render";
import { readPdfText } from "@sharadox/pdf-web-library/pdf-text-read";

const folder = fileURLToPath(new URL("../../node_modules/geist/dist/fonts/geist-sans", import.meta.url));

test("registers the caller's font faces once per family, and documents use them", async () => {
  const register = vi.spyOn(Font, "register");
  const geist = {
    family: "Geist",
    faces: [
      { source: `${folder}/Geist-Regular.ttf` },
      { source: `${folder}/Geist-Bold.ttf`, weight: 700 },
      { source: `${folder}/Geist-Italic.ttf`, style: "italic" as const },
    ],
  };
  registerPdfFonts([geist]);
  registerPdfFonts([geist]);
  expect(register).toHaveBeenCalledTimes(1);
  expect(register).toHaveBeenCalledWith({
    family: "Geist",
    fonts: [
      { src: `${folder}/Geist-Regular.ttf`, fontWeight: 400, fontStyle: "normal" },
      { src: `${folder}/Geist-Bold.ttf`, fontWeight: 700, fontStyle: "normal" },
      { src: `${folder}/Geist-Italic.ttf`, fontWeight: 400, fontStyle: "italic" },
    ],
  });
  const bytes = await renderPdf(
    <Document>
      <Page style={{ fontFamily: "Geist" }}>
        <Text>Orçamento · Almofadas</Text>
        <Text style={{ fontWeight: 700 }}>Total</Text>
      </Page>
    </Document>,
  );
  expect(await readPdfText(bytes)).toEqual(["Orçamento · Almofadas\nTotal"]);
  expect(new TextDecoder("latin1").decode(bytes)).toMatch(/\/FontName \/[A-Z]{6}\+Geist/);
});
