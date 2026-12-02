import { screen, waitFor } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/solid/agent"
import { expect, test, vi } from "vitest"
import { App } from "./App"
import { links } from "./content"
import { render } from "./test/render"

const agent = createAgent()

test("an agent can find every control by name and copy a colour", async () => {
  userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(() => <App />)

  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== "more")
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  expect(components.map((entry) => entry.label)).toContain("Copy #99FFE4")

  const result = await agent.act({ steps: [{ ref: "Copy #99FFE4", action: "press" }] })
  expect(result.ok, result.error?.message).toBe(true)
  expect(writeText).toHaveBeenCalledWith("#99FFE4")
})

test("install appears once, with every platform and variant linked to its theme", () => {
  render(() => <App />)
  for (const [platform, name] of [["macos", "macOS"], ["ios", "iOS"]] as const) {
    for (const [variant, label] of [["clean", "Clean"], ["pattern", "Pattern"]] as const) {
      const found = screen.getAllByRole("link", { name: `${name}, ${label}` })
      expect(found).toHaveLength(1)
      expect(found[0].getAttribute("href")).toBe(links[platform][variant])
    }
  }
})

test("on a computer, an iOS link shows a code to scan", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.queryByRole("img", { name: /QR code/ })).toBeNull()
  await user.hover(screen.getByRole("link", { name: "iOS, Pattern" }))
  await waitFor(() => expect(screen.getByRole("img", { name: "QR code for Vesper Pattern on iOS" })).toBeTruthy())
})

test("the chat shows both macOS variants and each screenshot only once", () => {
  render(() => <App />)
  for (const name of [/macOS in Vesper Clean/, /macOS in Vesper Pattern/, /chat list\./, /iOS in Vesper Clean/, /iOS in Vesper Pattern/]) {
    expect(screen.getAllByRole("img", { name })).toHaveLength(1)
  }
})

test("tapping a colour copies it and says so", async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(() => <App />)

  await user.click(screen.getByRole("button", { name: "Copy #FFC799" }))
  expect(writeText).toHaveBeenCalledWith("#FFC799")
  await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied #FFC799"))
})

test("Rauno Freiberg is credited and the original is linked", () => {
  render(() => <App />)
  const originals = screen.getAllByRole("link", { name: /raunofreiberg\/vesper|^Vesper$/ })
  expect(originals.length).toBeGreaterThan(1)
  for (const link of originals) expect(link.getAttribute("href")).toBe("https://github.com/raunofreiberg/vesper")
  expect(screen.getAllByText(/Rauno Freiberg/).length).toBeGreaterThan(1)
})
