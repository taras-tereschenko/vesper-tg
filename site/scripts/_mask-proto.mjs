import sharp from "sharp"
const src = process.argv[2] ?? "../showcase/shots/mac-clean-group.png"
const W = 1100
const { data, info } = await sharp(src).resize({ width: W, kernel: "lanczos3" }).raw().toBuffer({ resolveWithObject: true })
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const surfaces = ["#101010", "#161616", "#1C1C1C", "#1B2421", "#232323", "#282828", "#343434", "#FFC799", "#000000"].map(rgb)
const fills = ["#101010", "#161616", "#1C1C1C", "#232323", "#282828", "#1B2421", "#343434"]
const inks = ["#FFC799", "#99FFE4", "#FFFFFF", "#A0A0A0", "#7E7E7E", "#FF8080", "#D95B5B", "#101010"]
const out = {}
for (const hex of [...fills, ...inks]) {
  const F = rgb(hex)
  const isFill = fills.includes(hex)
  const m = Buffer.alloc(info.width * info.height)
  let n = 0
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    if (data[i + 3] < 250) continue
    const P = [data[i], data[i + 1], data[i + 2]]
    const d = Math.max(...P.map((v, k) => Math.abs(v - F[k])))
    if (d <= 3) { m[p] = 255; n++; continue }
    if (isFill) continue
    // Antialiased ink: P sits on the blend between this colour and one of the surfaces, nearer the ink.
    for (const B of surfaces) {
      const v = F.map((f, k) => f - B[k])
      const len2 = v.reduce((a, x) => a + x * x, 0)
      if (len2 < 900) continue
      const t = P.reduce((a, x, k) => a + (x - B[k]) * v[k], 0) / len2
      if (t < 0.4 || t > 1.05) continue
      const off = Math.hypot(...P.map((x, k) => x - (B[k] + t * v[k])))
      if (off < 10) { m[p] = Math.round(Math.min(1, t) * 255); n++; break }
    }
  }
  out[hex] = n
  await sharp(m, { raw: { width: info.width, height: info.height, channels: 1 } }).png({ compressionLevel: 9 }).toFile(`/tmp/ab/masks/${hex.slice(1)}.png`)
}
console.log(Object.entries(out).map(([h, n]) => `${h} ${(n / (info.width * info.height) * 100).toFixed(2)}%`).join("\n"))
