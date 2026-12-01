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

test("install appears once, with every platform and variant linked to its theme", () => {
  render(() => <App />)
  for (const [platform, name] of [["macos", "macOS"], ["ios", "iOS"]] as const) {
    for (const [variant, label] of [["clean", "Clean"], ["pattern", "Pattern"]] as const) {
      const links_ = screen.getAllByRole("link", { name: `Add ${name} ${label} to Telegram` })
      expect(links_).toHaveLength(1)
      expect(links_[0].getAttribute("href")).toBe(links[platform][variant])
    }
  }
})

test("on a computer, an iOS option shows a code to scan instead of opening Telegram for macOS", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.queryByRole("img", { name: /QR code/ })).toBeNull()
  await user.click(screen.getByRole("link", { name: "Add iOS Pattern to Telegram" }))
  await waitFor(() => expect(screen.getByRole("img", { name: "QR code for Vesper Pattern on iOS" })).toBeTruthy())
  expect(screen.getByRole("link", { name: "Open the link here instead" }).getAttribute("href")).toBe(links.ios.pattern)
})

test("the chat's Clean and Pattern keys swap the photo, and only the one on show is announced", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  await user.click(screen.getByRole("radio", { name: "Pattern" }))
  flush()
  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Pattern/ })).toBeTruthy()
  expect(screen.queryByRole("img", { name: /^Telegram for macOS in Vesper Clean/ })).toBeNull()

  await user.keyboard("{ArrowLeft}")
  flush()
  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Clean/ })).toBeTruthy()
})

test("a colour in the palette copies its value and keeps it on screen", async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(() => <App />)

  const hex = screen.getByRole("button", { name: "Copy #FFC799" })
  await user.click(hex)
  expect(writeText).toHaveBeenCalledWith("#FFC799")
  await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied #FFC799"))
  expect(hex.textContent).toContain("#FFC799")
})

test("each screenshot appears once and Rauno Freiberg is credited", () => {
  render(() => <App />)
  for (const name of [/group chat with a code block/, /direct message on the doodle wallpaper/, /the chat list\./, /Clean: a direct message/]) {
    expect(screen.getAllByRole("img", { name })).toHaveLength(1)
  }
  expect(screen.getAllByText(/Rauno Freiberg/).length).toBeGreaterThan(0)
  expect(screen.getByRole("main")).toBeTruthy()
})
