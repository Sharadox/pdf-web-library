import { createHash } from "node:crypto";

/**
 * A file's SHA-256 in hexadecimal: stored beside a PDF when it is sent, it proves later that the stored file is the one
 * the client received.
 *
 * @example
 * const sha256 = hashPdf(await renderPdf(document));
 */
export function hashPdf(bytes: Uint8Array): string {
  return createHash("sha256").update(bytes).digest("hex");
}
