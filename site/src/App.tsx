import { onSettled } from "solid-js"
import { Chat } from "./Chat"
import { detectDevice } from "./InstallLink"
import { Poster } from "./Poster"

export function App() {
  onSettled(() => detectDevice())
  return (
    <>
      <Poster />
      <Chat />
    </>
  )
}
