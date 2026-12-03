import * as stylex from "@stylexjs/stylex"
import { onSettled } from "solid-js"
import { Chat } from "./Chat"
import { detectDevice } from "./InstallLink"
import { Poster } from "./Poster"

// Past the end of the page, Safari shows the root's colour under its bottom bar, so the root is the poster's
// black while the top of the page is on screen and the chat's #101010 once the chat reaches the bottom.
function trackPageEnd() {
  const root = document.documentElement
  const update = () => {
    const chat = document.querySelector("#root > section:nth-of-type(2)")
    const atChat = chat ? chat.getBoundingClientRect().top < innerHeight / 2 : false
    root.toggleAttribute("data-chat", atChat)
  }
  update()
  addEventListener("scroll", update, { passive: true })
  addEventListener("resize", update)
  return () => {
    removeEventListener("scroll", update)
    removeEventListener("resize", update)
  }
}

export function App() {
  onSettled(() => {
    detectDevice()
    return trackPageEnd()
  })
  return (
    <>
      <Poster />
      <Chat />
      <div aria-hidden="true" {...stylex.attrs(styles.guard, styles.top)} />
      <div aria-hidden="true" {...stylex.attrs(styles.guard, styles.bottom)} />
    </>
  )
}

const styles = stylex.create({
  // Safari 26 colours the area under its bars from the fixed or sticky element at the middle of each edge,
  // 4px inside the viewport, and keeps that colour. The chat's bars cross the bottom edge as they scroll in,
  // and, being clear, left a flat black fill under the toolbar. These empty, clear strips sit over that row
  // at every scroll position, so Safari finds no colour and the page shows through its glass bars. They
  // take taps (pointer-events: none would make WebKit look past them), but only the 8px at each edge.
  guard: {
    position: "fixed",
    insetInline: 0,
    height: 8,
    zIndex: 30,
  },
  top: { top: 0 },
  bottom: { bottom: 0 },
})
