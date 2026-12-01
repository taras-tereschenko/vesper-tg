import { screen, waitFor } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/solid/agent"
import { flush } from "solid-js"
import { expect, test, vi } from "vitest"
import { App } from "./App"
import { links } from "./content"
import { render } from "./test/render"

const agent = createAgent()
const link = () => screen.getByRole("link", { name: "Open in Telegram" })

test("an agent can find every control and pick a theme", async () => {
  render(() => <App />)

  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== "more")
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  const labels = components.map((entry) => entry.label)
  for (const label of ["platform", "variant", "chat", "Open in Telegram", "Copy grey #101010", "Copy Canvas colour #101010"]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label)
  }

  const result = await agent.act({
    steps: [
      { ref: "platform", action: "setValue", args: ["ios"] },
      { ref: "variant", action: "setValue", args: ["pattern"] },
      { ref: "chat", action: "setValue", args: ["dm"] },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  flush()
  expect(link().getAttribute("href")).toBe(links.ios.pattern)
  expect(screen.getByRole("radio", { name: "Direct" }).getAttribute("aria-checked")).toBe("true")
})

test("every platform and variant opens its own link", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  for (const [platform, label] of [["macos", "macOS"], ["ios", "iOS"]] as const) {
    await user.click(screen.getByRole("radio", { name: label }))
    for (const [variant, name] of [["clean", "Clean"], ["pattern", "Pattern"]] as const) {
      await user.click(screen.getByRole("radio", { name }))
      flush()
      expect(link().getAttribute("href"), `${platform} ${variant}`).toBe(links[platform][variant])
    }
  }
})

test("the arrow keys move between variants", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  screen.getByRole("radio", { name: "Clean" }).focus()
  await user.keyboard("{ArrowRight}")
  flush()
  expect(screen.getByRole("radio", { name: "Pattern" }).getAttribute("aria-checked")).toBe("true")
  expect(link().getAttribute("href")).toBe(links.macos.pattern)
})

test("iOS on a computer shows a QR code to scan, macOS doesn't", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.queryByRole("img", { name: /QR code/ })).toBeNull()
  await user.click(screen.getByRole("radio", { name: "iOS" }))
  flush()
  expect(screen.getByRole("img", { name: "QR code for Vesper Clean for iOS" })).toBeTruthy()
})

test("only the screenshot on show is announced", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.getByRole("img", { name: /macOS in Vesper Clean, showing the Design Crit group/ })).toBeTruthy()
  await user.click(screen.getByRole("radio", { name: "Pattern" }))
  await user.click(screen.getByRole("radio", { name: "Direct" }))
  flush()
  expect(screen.getByRole("img", { name: /macOS in Vesper Pattern, showing a direct message/ })).toBeTruthy()
  expect(screen.queryByRole("img", { name: /macOS in Vesper Clean/ })).toBeNull()
})

test("a copied colour shows up as a sent message", async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(() => <App />)

  await user.click(screen.getByRole("button", { name: "Copy Links, buttons, badges colour #FFC799" }))
  expect(writeText).toHaveBeenCalledWith("#FFC799")
  await waitFor(() => expect(screen.getByText("#FFC799", { selector: "[data-slot=toast-title]" })).toBeTruthy())
})

test("the theme files download from this site", () => {
  render(() => <App />)
  for (const name of ["vesper.palette", "vesper-pattern.palette", "vesper.tgios-theme", "vesper-pattern.tgios-theme"]) {
    const file = screen.getByRole("link", { name })
    expect(file.getAttribute("href")).toBe(`/files/${name}`)
    expect(file.hasAttribute("download")).toBe(true)
  }
})
