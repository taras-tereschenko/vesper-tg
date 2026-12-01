// Prepares what the page takes from the theme repo, so nothing is copied by hand:
// - ../showcase/shots/*.png (the privacy-checked captures) as AVIF and WebP at the widths the page asks for, in src/shots/
// - index maps of which swatch paints each pixel of the macOS captures, for the colour inspector
// src/shots/ is generated and not committed.
import { mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs"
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


// Index maps for the colour inspector: one lossless greyscale PNG per macOS capture, where each pixel holds
// the 1-based index of the swatch it's painted with (0 for none), plus each swatch's share of the window.
// Antialiased text counts towards its ink when it sits on the blend between that ink and a surface.
const { swatches } = await import("../src/swatches.ts")
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const surfaces = ["#101010", "#161616", "#1C1C1C", "#1B2421", "#232323", "#282828", "#343434", "#FFC799", "#000000"].map(rgb)
const coverage = {}
for (const variant of ["clean", "pattern"]) {
  const name = `mac-${variant}-group`
  const input = join(src, `${name}.png`)
  const target = join(out, `${name}-index.png`)
  const { data, info } = await sharp(input).raw().toBuffer({ resolveWithObject: true })
  const index = Buffer.alloc(info.width * info.height)
  const counts = new Array(swatches.length).fill(0)
  let window = 0
  const inks = swatches.map((s, i) => ({ i, F: rgb(s.hex), ink: s.kind === "ink" }))
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    if (data[i + 3] < 250) continue
    window++
    const P = [data[i], data[i + 1], data[i + 2]]
    let hit = inks.find(({ F }) => Math.max(Math.abs(P[0] - F[0]), Math.abs(P[1] - F[1]), Math.abs(P[2] - F[2])) <= 3)
    if (!hit) {
      hit = inks.find(({ F, ink }) =>
        ink &&
        surfaces.some((B) => {
          const v = [F[0] - B[0], F[1] - B[1], F[2] - B[2]]
          const len2 = v[0] * v[0] + v[1] * v[1] + v[2] * v[2]
          if (len2 < 900) return false
          const t = ((P[0] - B[0]) * v[0] + (P[1] - B[1]) * v[1] + (P[2] - B[2]) * v[2]) / len2
          if (t < 0.45 || t > 1.05) return false
          return Math.hypot(P[0] - B[0] - t * v[0], P[1] - B[1] - t * v[1], P[2] - B[2] - t * v[2]) < 10
        }),
      )
    }
    if (hit) {
      index[p] = hit.i + 1
      counts[hit.i]++
    }
  }
  coverage[variant] = counts.map((n) => Math.round((n / window) * 10000) / 100)
  await sharp(index, { raw: { width: info.width, height: info.height, channels: 1 } })
    .png({ compressionLevel: 9, palette: false })
    .toFile(target)
  console.log("index:", name, statSync(target).size, "bytes")
}
writeFileSync(join(out, "coverage.json"), JSON.stringify(coverage))
