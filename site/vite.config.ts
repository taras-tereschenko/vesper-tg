import stylex from "@stylexjs/unplugin"
import solid from "@solidjs/vite-plugin"
import { defineConfig, type Plugin } from "vite"

// In development StyleX serves its CSS from a virtual endpoint; the build appends it to the CSS asset.
const stylexDevCss = (): Plugin => ({
  name: "stylex-dev-css",
  apply: "serve",
  transformIndexHtml: (html) => html.replace("</head>", '<link rel="stylesheet" href="/virtual:stylex.css">\n</head>'),
})

export default defineConfig({
  plugins: [stylex.vite({ useCSSLayers: true }), solid(), stylexDevCss()],
  optimizeDeps: { exclude: ["@ui-sdk/core"] },
  server: { allowedHosts: [".ts.net"] },
  preview: { allowedHosts: [".ts.net"] },
  build: { target: "es2022", cssMinify: "lightningcss", assetsInlineLimit: 0 },
})
