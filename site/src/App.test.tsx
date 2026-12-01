import { screen, waitFor } from "@testing-library/dom"
import userEvent from "@testing-library/user-event"
import { createAgent } from "@ui-sdk/solid/agent"
import { flush } from "solid-js"
import { expect, test, vi } from "vitest"
import { App } from "./App"
import { links } from "./content"
import { render } from "./test/render"

const agent = createAgent()

test("an agent can find every control and switch the screenshots", async () => {
  render(() => <App />)

  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== "more")
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  const labels = components.map((entry) => entry.label)
  for (const label of ["Variant shown", "Copy grey #101010", "Copy Canvas colour #101010"]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label)
  }

  const result = await agent.act({ steps: [{ ref: "Variant shown", action: "setValue", args: ["pattern"] }] })
  expect(result.ok, result.error?.message).toBe(true)
  flush()
  expect(screen.getByRole("img", { name: /^Telegram for macOS in Vesper Pattern/ })).toBeTruthy()
})

test("each platform and variant has its own install link", () => {
  render(() => <App />)
  for (const [platform, name] of [["macos", "macOS"], ["ios", "iOS"]] as const) {
    expect(screen.getByRole("link", { name: `${name}, Clean` }).getAttribute("href")).toBe(links[platform].clean)
    expect(screen.getByRole("link", { name: `${name}, Pattern` }).getAttribute("href")).toBe(links[platform].pattern)
  }
})

test("the variant toggle swaps every screenshot, and only the ones on show are announced", async () => {
  const user = userEvent.setup()
  render(() => <App />)

  expect(screen.getAllByRole("img", { name: /Vesper Clean/ })).toHaveLength(3)
  expect(screen.queryAllByRole("img", { name: /Vesper Pattern/ })).toHaveLength(0)

  await user.click(screen.getByRole("radio", { name: "Pattern" }))
  flush()
  expect(screen.getAllByRole("img", { name: /Vesper Pattern/ })).toHaveLength(3)
  expect(screen.queryAllByRole("img", { name: /Vesper Clean/ })).toHaveLength(0)
  expect(screen.getByRole("img", { name: "Telegram for iOS in Vesper: the chat list." })).toBeTruthy()

  screen.getByRole("radio", { name: "Pattern" }).focus()
  await user.keyboard("{ArrowLeft}")
  flush()
  expect(screen.getAllByRole("img", { name: /Vesper Clean/ })).toHaveLength(3)
})

test("copying a colour writes it to the clipboard and says so", async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(() => <App />)

  const button = screen.getByRole("button", { name: "Copy Links, buttons, badges colour #FFC799" })
  await user.click(button)
  expect(writeText).toHaveBeenCalledWith("#FFC799")
  await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Copied #FFC799"))
  expect(button.textContent).toBe("Copied")
})

test("a failed copy says what to do instead", async () => {
  const user = userEvent.setup()
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"))
  render(() => <App />)

  await user.click(screen.getByRole("button", { name: "Copy grey #343434" }))
  await waitFor(() =>
    expect(screen.getByRole("status").textContent).toBe("Couldn't copy #343434. Select it and copy it instead."),
  )
})

test("the theme files download from this site", () => {
  render(() => <App />)
  for (const name of ["vesper.palette", "vesper-pattern.palette", "vesper.tgios-theme", "vesper-pattern.tgios-theme"]) {
    const file = screen.getByRole("link", { name })
    expect(file.getAttribute("href")).toBe(`/files/${name}`)
    expect(file.hasAttribute("download")).toBe(true)
  }
})
