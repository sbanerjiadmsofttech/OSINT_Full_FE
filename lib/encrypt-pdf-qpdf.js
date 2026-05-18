import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

let qpdfModulePromise = null;

/** Resolve qpdf.wasm without Next.js RSC-broken require.resolve paths. */
function getWasmDir() {
  const fileName = "qpdf.wasm";
  const candidates = [
    path.join(process.cwd(), "lib", "vendor", "qpdf-wasm"),
    path.join(process.cwd(), "node_modules", "@neslinesli93", "qpdf-wasm", "dist"),
  ];

  for (const dir of candidates) {
    if (existsSync(path.join(dir, fileName))) {
      return dir;
    }
  }

  throw new Error(
    `qpdf.wasm not found. Run npm install (postinstall copies it to lib/vendor/qpdf-wasm). Tried: ${candidates.join(", ")}`,
  );
}

async function getQpdfModule() {
  if (!qpdfModulePromise) {
    const wasmDir = getWasmDir();
    await readFile(path.join(wasmDir, "qpdf.wasm"));

    const createModule = (await import("@neslinesli93/qpdf-wasm")).default;
    qpdfModulePromise = createModule({
      locateFile: (file) => path.join(wasmDir, file),
    });
  }
  return qpdfModulePromise;
}

/**
 * Password-protect PDF bytes using QPDF (WASM). Does not rewrite via pdf-lib —
 * preserves Chromium content streams for Adobe Acrobat.
 */
export async function encryptPdfWithQpdf(
  pdfBytes,
  userPassword,
  ownerPassword = userPassword,
) {
  const qpdf = await getQpdfModule();
  const input =
    pdfBytes instanceof Uint8Array ? pdfBytes : new Uint8Array(pdfBytes);

  const inFile = `/encrypt-in-${Date.now()}.pdf`;
  const outFile = `/encrypt-out-${Date.now()}.pdf`;

  try {
    qpdf.FS.writeFile(inFile, input);

    const exitCode = qpdf.callMain([
      "--encrypt",
      userPassword,
      ownerPassword,
      "256",
      "--print=full",
      "--modify=none",
      "--extract=y",
      "--annotate=y",
      "--",
      inFile,
      outFile,
    ]);

    if (exitCode !== 0) {
      throw new Error(`QPDF encryption failed (exit code ${exitCode})`);
    }

    return qpdf.FS.readFile(outFile);
  } finally {
    try {
      qpdf.FS.unlink(inFile);
    } catch {
      /* ignore */
    }
    try {
      qpdf.FS.unlink(outFile);
    } catch {
      /* ignore */
    }
  }
}
