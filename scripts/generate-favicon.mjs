import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve("public");
const source = path.join(root, "offshorite-logo.webp");
const tempPng = path.join(root, ".favicon-source.png");
const squarePng = path.join(root, "favicon-512.png");

function hasSips() {
  try {
    execSync("sips --help", { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function run(command) {
  execSync(command, { stdio: "inherit" });
}

function writeIco(pngPath, icoPath) {
  const png = fs.readFileSync(pngPath);
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry[0] = 32;
  entry[1] = 32;
  entry[4] = 1;
  entry[6] = 32;
  entry.writeUInt32LE(png.length, 8);
  entry.writeUInt32LE(22, 12);

  fs.writeFileSync(icoPath, Buffer.concat([header, entry, png]));
}

if (!fs.existsSync(source)) {
  throw new Error(`Logo not found at ${source}`);
}

if (!hasSips()) {
  console.warn("Skipping favicon generation: `sips` is only available on macOS.");
  console.warn("Use the committed favicon files in public/, or run this script on macOS.");
  process.exit(0);
}

run(`sips -s format png "${source}" --out "${tempPng}"`);
run(`sips --resampleWidth 460 "${tempPng}" -o "${tempPng}"`);
run(`sips -p 512 512 "${tempPng}" --padColor 0a0f1a -o "${squarePng}"`);

const sizes = [
  ["favicon-512.png", 512],
  ["apple-touch-icon.png", 192],
  ["favicon-48.png", 48],
  ["favicon-32.png", 32],
  ["favicon-16.png", 16]
];

for (const [filename, size] of sizes) {
  run(`sips -z ${size} ${size} "${squarePng}" --out "${path.join(root, filename)}"`);
}

fs.copyFileSync(path.join(root, "favicon-32.png"), path.join(root, "favicon.png"));
writeIco(path.join(root, "favicon-32.png"), path.join(root, "favicon.ico"));
fs.unlinkSync(tempPng);

console.log("Favicon assets generated in public/");
