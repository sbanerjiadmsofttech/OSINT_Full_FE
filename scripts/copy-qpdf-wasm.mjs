import { copyFileSync, mkdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(
  root,
  "node_modules",
  "@neslinesli93",
  "qpdf-wasm",
  "dist",
);
const destDir = path.join(root, "lib", "vendor", "qpdf-wasm");

const wasmSrc = path.join(srcDir, "qpdf.wasm");
if (!existsSync(wasmSrc)) {
  console.warn("[copy-qpdf-wasm] skip: qpdf.wasm not found at", wasmSrc);
  process.exit(0);
}

mkdirSync(destDir, { recursive: true });
copyFileSync(wasmSrc, path.join(destDir, "qpdf.wasm"));
console.log("[copy-qpdf-wasm] copied to", destDir);
