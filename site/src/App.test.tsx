import { screen, waitFor } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/solid/agent"
import { flush } from "solid-js"
import { expect, test, vi } from "vitest"
import { App } from "./App"
import { links } from "./content"
import { swatches } from "./swatches"
import { render } from "./test/render"

const agent = createAgent()
const readout = () => screen.getByText(/^#[0-9A-F]{6}$/, { selector: "span" }).parentElement!

test("an agent can find every control, pick a variant and light up a colour", async () => {
  render(() => <App />)

  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== "more")
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  const labels = components.map((entry) => entry.label)
  for (const label of ["Variant shown", "Colour to light up"]) expect(labels).toContain(label)

  const result = await agent.act({
    steps: [
      { ref: "Variant shown", action: "setValue", args: ["pattern"] },
      { ref: "Colour to light up", action: "setValue", args: ["#FFC799"] },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  flush()
  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Pattern/ })).toBeTruthy()
  expect(readout().textContent).toContain("Links, buttons, badges and the open chat")
  expect(readout().textContent).toContain("button.background in Vesper")
})

test("each platform and variant has its own install link", () => {
  render(() => <App />)
  for (const [platform, name] of [["macos", "macOS"], ["ios", "iOS"]] as const) {
    expect(screen.getByRole("link", { name: `${name}, Clean` }).getAttribute("href")).toBe(links[platform].clean)
    expect(screen.getByRole("link", { name: `${name}, Pattern` }).getAttribute("href")).toBe(links[platform].pattern)
  }
})

test("on a computer, an iOS link shows a code to scan", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.queryByRole("img", { name: /QR code/ })).toBeNull()
  await user.hover(screen.getByRole("link", { name: "iOS, Pattern" }))
  await waitFor(() => expect(screen.getByRole("img", { name: "QR code for Vesper Pattern on iOS" })).toBeTruthy())
})

test("the variant toggle swaps every screenshot, and only the ones on show are announced", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.getAllByRole("img", { name: /Vesper Clean/ })).toHaveLength(3)
  await user.click(screen.getByRole("radio", { name: "Pattern" }))
  flush()
  expect(screen.getAllByRole("img", { name: /Vesper Pattern/ })).toHaveLength(3)
  expect(screen.queryAllByRole("img", { name: /Vesper Clean/ })).toHaveLength(0)
  expect(screen.getByText("Telegram for iOS, in Pattern.")).toBeTruthy()
})

test("every swatch can be picked with the keyboard, and says where it comes from", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.getAllByRole("radio", { name: /^#[0-9A-F]{6}$/ })).toHaveLength(swatches.length)
  await user.click(screen.getByRole("radio", { name: "#101010" }))
  flush()
  expect(readout().textContent).toContain("The chat canvas")
  expect(readout().textContent).toContain("46.5% of this window")

  await user.keyboard("{ArrowLeft}")
  flush()
  expect(readout().textContent).toContain("Not Vesper's: a deeper #99FFE4")
  expect(readout().textContent).toContain("Not in this window")
})

test("the readout copies the colour on show", async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(() => <App />)

  await user.click(screen.getByRole("radio", { name: "#99FFE4" }))
  flush()
  const copy = screen.getByRole("button", { name: "Copy #99FFE4" })
  await user.click(copy)
  expect(writeText).toHaveBeenCalledWith("#99FFE4")
  await waitFor(() => expect(copy.textContent).toBe("Copied"))
})
