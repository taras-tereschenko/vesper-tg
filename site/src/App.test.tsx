import { screen, waitFor } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/solid/agent"
import { flush } from "solid-js"
import { expect, test, vi } from "vitest"
import { App } from "./App"
import { links } from "./content"
import { render } from "./test/render"

const agent = createAgent()

test("an agent can find the controls and switch the macOS photo to Pattern", async () => {
  render(() => <App />)

  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== "more")
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  expect(components.map((entry) => entry.label)).toContain("Variant shown")

  const result = await agent.act({ steps: [{ ref: "Variant shown", action: "setValue", args: ["pattern"] }] })
  expect(result.ok, result.error?.message).toBe(true)
  flush()
  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Pattern/ })).toBeTruthy()
  expect(screen.getByText(/Telegram for macOS, in Pattern\./)).toBeTruthy()
})

test("the poster and the chat both link every platform and variant to its theme", () => {
  render(() => <App />)
  for (const [platform, name] of [["macos", "macOS"], ["ios", "iOS"]] as const) {
    for (const [variant, label] of [["clean", "Clean"], ["pattern", "Pattern"]] as const) {
      expect(screen.getByRole("link", { name: `${name}, ${label}` }).getAttribute("href")).toBe(links[platform][variant])
      expect(screen.getByRole("link", { name: `Install ${name} ${label}` }).getAttribute("href")).toBe(
        links[platform][variant],
      )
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

test("the chat's Clean and Pattern keys swap the photo, and only the one on show is announced", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Clean/ })).toBeTruthy()
  await user.click(screen.getByRole("radio", { name: "Pattern" }))
  flush()
  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Pattern/ })).toBeTruthy()
  expect(screen.queryByRole("img", { name: /^Telegram for macOS in Vesper Clean/ })).toBeNull()

  await user.keyboard("{ArrowLeft}")
  flush()
  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Clean/ })).toBeTruthy()
})

test("a colour in the code block copies its value", async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(() => <App />)

  const hex = screen.getByRole("button", { name: "Copy Links and buttons colour #FFC799" })
  await user.click(hex)
  expect(writeText).toHaveBeenCalledWith("#FFC799")
  await waitFor(() => expect(hex.textContent).toContain("Copied"))
})

test("the credits name Rauno Freiberg and link the original theme", () => {
  render(() => <App />)
  const originals = screen.getAllByRole("link", { name: /raunofreiberg\/vesper|Rauno Freiberg's editor theme/ })
  for (const link of originals) expect(link.getAttribute("href")).toBe("https://github.com/raunofreiberg/vesper")
  expect(screen.getAllByText(/Rauno Freiberg/).length).toBeGreaterThan(1)
})
