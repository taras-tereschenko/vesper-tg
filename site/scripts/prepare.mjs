// Prepares what the page takes from the theme repo, so nothing is copied by hand:
// - ../showcase/shots/*.png (the privacy-checked captures) as AVIF and WebP at the widths the page asks for, in src/shots/
// - the four theme files, in public/files/, so "Download" is a same-origin link the browser saves
// Both folders are generated and not committed.
import { copyFileSync, mkdirSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import sharp from "sharp"

const src = new URL("../../showcase/shots/", import.meta.url).pathname
const out = new URL("../src/shots/", import.meta.url).pathname
mkdirSync(out, { recursive: true })

const widths = (name) => (name.startsWith("mac-") ? [880, 1320, 1760, 2200] : [325, 488, 650])

for (const file of readdirSync(src).filter((f) => f.endsWith(".png"))) {
  const name = file.replace(/\.png$/, "")
  const input = join(src, file)
  for (const w of widths(name)) {
    for (const [ext, opts] of [
      ["avif", { quality: 62, effort: 6 }],
      ["webp", { quality: 82, effort: 6 }],
    ]) {
      const target = join(out, `${name}-${w}.${ext}`)
      try {
        if (statSync(target).mtimeMs > statSync(input).mtimeMs) continue
      } catch {}
      await sharp(input).resize({ width: w })[ext](opts).toFile(target)
    }
  }
  console.log("shots:", name)
}

const files = new URL("../public/files/", import.meta.url).pathname
mkdirSync(files, { recursive: true })
for (const name of ["vesper.palette", "vesper-pattern.palette", "vesper.tgios-theme", "vesper-pattern.tgios-theme"]) {
  copyFileSync(new URL(`../../${name}`, import.meta.url), join(files, name))
}
