// @vitest-environment node
import { expect, test } from "vitest";
import { hashPdf } from "@sharadox/pdf-web-library/pdf-hash";

test("gives a file's SHA-256 in hexadecimal, to prove later that a stored PDF is the one sent", () => {
  expect(hashPdf(new TextEncoder().encode("abc"))).toBe(
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  );
});
