import fs from "node:fs"
import path from "node:path"

const root = process.cwd()
const buildIdPath = path.join(root, ".next", "BUILD_ID")
const templatePath = path.join(root, "scripts", "sw.template.js")
const outputPath = path.join(root, "public", "sw.js")

if (!fs.existsSync(buildIdPath)) {
  console.error("[stamp-sw] .next/BUILD_ID tidak ditemukan. Jalankan setelah next build.")
  process.exit(1)
}

const buildId = fs.readFileSync(buildIdPath, "utf8").trim()
if (!buildId) {
  console.error("[stamp-sw] BUILD_ID kosong.")
  process.exit(1)
}

const template = fs.readFileSync(templatePath, "utf8")
if (!template.includes("__BUILD_VERSION__")) {
  console.error("[stamp-sw] placeholder __BUILD_VERSION__ tidak ditemukan.")
  process.exit(1)
}

fs.writeFileSync(outputPath, template.replaceAll("__BUILD_VERSION__", buildId))
console.log(`[stamp-sw] public/sw.js distempel untuk build ${buildId}`)
