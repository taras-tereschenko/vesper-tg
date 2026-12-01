import * as stylex from "@stylexjs/stylex"
import { createSignal } from "solid-js"
import { Choice } from "./Choice"
import { author, files, rauno, repo, vesper, type Chat, type Platform, type Variant } from "./content"
import { Install } from "./Install"
import { Palette } from "./Palette"
import { Stage } from "./Stage"
import { color, font } from "./tokens.stylex"

// iPadOS reports a Mac user agent; touch points tell them apart.
const onIOS =
  /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)

const finePointer = matchMedia("(pointer: fine)").matches

// ?platform=ios&variant=pattern links straight to a theme; otherwise the device picks the platform.
const query = new URLSearchParams(location.search)
const fromQuery = <T extends string>(key: string, values: readonly T[]) =>
  values.find((value) => value === query.get(key))

const initial: Platform =
  fromQuery("platform", ["macos", "ios"]) ?? (onIOS || matchMedia("(max-width: 719px)").matches ? "ios" : "macos")

const remember = (key: string, value: string) => {
  const url = new URL(location.href)
  url.searchParams.set(key, value)
  history.replaceState(null, "", url)
}

export function App() {
  const [platform, setPlatform] = createSignal<Platform>(initial)
  const [variant, setVariant] = createSignal<Variant>(fromQuery("variant", ["clean", "pattern"]) ?? "clean")
  const [chat, setChat] = createSignal<Chat>("group")

  return (
    <div {...stylex.attrs(styles.page)}>
      <a {...stylex.attrs(styles.skip)} href="#title">
        Skip to content
      </a>
      <header {...stylex.attrs(styles.header)}>
        <a {...stylex.attrs(styles.brand)} href="/" aria-label="Vesper for Telegram, home">
          <img src="/favicon.svg" width="28" height="28" alt="" {...stylex.attrs(styles.icon)} />
          <span>Vesper for Telegram</span>
        </a>
        <a {...stylex.attrs(styles.quiet)} href={repo}>
          Source on GitHub
        </a>
      </header>

      <main {...stylex.attrs(styles.main)}>
        <section {...stylex.attrs(styles.hero)} aria-labelledby="title">
          <div {...stylex.attrs(styles.copy)}>
            <h1 id="title" tabindex="-1" {...stylex.attrs(styles.h1)}>
              Your editor's colours, in your chats
            </h1>
            <p {...stylex.attrs(styles.sub)}>
              A dark theme for Telegram on macOS and iOS, ported from{" "}
              <a {...stylex.attrs(styles.link)} href={vesper}>
                Vesper
              </a>{" "}
              by{" "}
              <a {...stylex.attrs(styles.link)} href={rauno}>
                Rauno Freiberg
              </a>
              . Your messages are <span {...stylex.attrs(styles.mint)}>peppermint</span>, links and buttons are{" "}
              <span {...stylex.attrs(styles.orange)}>orange</span>, and every grey is one of Vesper's own.
            </p>

            <div {...stylex.attrs(styles.controls)}>
              <Choice
                label="platform"
                value={platform()}
                onChange={(next) => {
                  setPlatform(next)
                  remember("platform", next)
                }}
                options={[
                  { value: "macos", label: "macOS" },
                  { value: "ios", label: "iOS" },
                ]}
              />
              <Choice
                label="variant"
                value={variant()}
                onChange={(next) => {
                  setVariant(next)
                  remember("variant", next)
                }}
                description={
                  variant() === "clean" ? "A solid #101010 canvas behind your chats." : "Telegram's doodle pattern on black."
                }
                options={[
                  { value: "clean", label: "Clean" },
                  { value: "pattern", label: "Pattern" },
                ]}
              />
              <Install platform={platform()} variant={variant()} onIOS={onIOS} finePointer={finePointer} />
            </div>
          </div>

          <figure {...stylex.attrs(styles.figure)}>
            <Stage platform={platform()} variant={variant()} chat={chat()} initial={initial} />
            <figcaption {...stylex.attrs(styles.caption)}>
              <span {...stylex.attrs(styles.captionText)}>Demo chats. The people in them are made up.</span>
              <Choice
                label="chat"
                value={chat()}
                onChange={setChat}
                align="end"
                options={[
                  { value: "group", label: "Group" },
                  { value: "dm", label: "Direct" },
                ]}
              />
            </figcaption>
          </figure>
        </section>

        <Palette />

        <section {...stylex.attrs(styles.files)} aria-labelledby="files">
          <h2 id="files" {...stylex.attrs(styles.h2)}>
            Prefer a file?
          </h2>
          <div {...stylex.attrs(styles.fileGrid)}>
            <div {...stylex.attrs(styles.fileCol)}>
              <h3 {...stylex.attrs(styles.h3)}>Telegram for macOS</h3>
              <p {...stylex.attrs(styles.body)}>
                Download a palette, then open Settings → Appearance → … → Create New Theme → Edit → Update from file.
              </p>
              <Downloads names={[files.macos.clean, files.macos.pattern]} />
              <p {...stylex.attrs(styles.note)}>
                The local theme editor drops the outgoing bubble colours when it syncs to the cloud. The link above
                keeps them.
              </p>
            </div>
            <div {...stylex.attrs(styles.fileCol)}>
              <h3 {...stylex.attrs(styles.h3)}>Telegram for iOS</h3>
              <p {...stylex.attrs(styles.body)}>
                Send the file to Saved Messages, or AirDrop it, then tap it and tap Apply.
              </p>
              <Downloads names={[files.ios.clean, files.ios.pattern]} />
            </div>
          </div>
        </section>
      </main>

      <footer {...stylex.attrs(styles.footer)}>
        <p>
          Colours from{" "}
          <a {...stylex.attrs(styles.footLink)} href={vesper}>
            Vesper
          </a>{" "}
          by Rauno Freiberg. Telegram icon from{" "}
          <a {...stylex.attrs(styles.footLink)} href="https://hugeicons.com">
            Hugeicons
          </a>
          . Not affiliated with Telegram.
        </p>
        <p>
          Ported by{" "}
          <a {...stylex.attrs(styles.footLink)} href={author}>
            Taras Tereschenko
          </a>
          . MIT licence,{" "}
          <a {...stylex.attrs(styles.footLink)} href={repo}>
            source on GitHub
          </a>
          .
        </p>
      </footer>
    </div>
  )
}

function Downloads(props: { names: string[] }) {
  return (
    <ul {...stylex.attrs(styles.downloads)}>
      {props.names.map((name) => (
        <li>
          <a {...stylex.attrs(styles.download)} href={`/files/${name}`} download>
            <svg {...stylex.attrs(styles.downloadIcon)} viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 2.5v8m0 0L4.8 7.3M8 10.5l3.2-3.2M3 13.5h10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span translate="no">{name}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}

const wide = "@media (min-width: 1080px)"
const narrow = "@media (max-width: 719px)"

const styles = stylex.create({
  page: {
    maxWidth: 1320,
    marginInline: "auto",
    paddingInline: {
      default: 32,
      [narrow]: 16,
    },
    color: color.text,
    fontFamily: font.sans,
  },
  skip: {
    position: "absolute",
    top: 12,
    left: 12,
    zIndex: 100,
    paddingBlock: 8,
    paddingInline: 12,
    borderRadius: 8,
    backgroundColor: color.bar,
    color: color.text,
    fontSize: 14,
    textDecoration: "none",
    translate: {
      default: "0 -200%",
      ":focus-visible": "0 0",
    },
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    height: 72,
    paddingTop: "env(safe-area-inset-top)",
  },
  brand: {
    display: "inline-flex",
    alignItems: "center",
    gap: 10,
    color: color.text,
    textDecoration: "none",
    fontSize: 15,
    fontWeight: 500,
    letterSpacing: "-0.01em",
  },
  icon: {
    borderRadius: 7,
  },
  quiet: {
    fontSize: 14,
    color: {
      default: color.muted,
      "@media (hover: hover)": { ":hover": color.text },
    },
    textDecoration: "none",
    transitionProperty: "color",
    transitionDuration: "160ms",
  },
  main: {
    display: "grid",
    gap: {
      default: 140,
      [narrow]: 96,
    },
    paddingBottom: 120,
  },
  hero: {
    display: "grid",
    gridTemplateColumns: {
      default: "1fr",
      [wide]: "minmax(360px, 420px) minmax(0, 1fr)",
    },
    alignItems: "center",
    columnGap: 64,
    rowGap: 48,
    paddingTop: {
      default: 40,
      [wide]: 56,
    },
  },
  copy: {
    display: "grid",
    gap: 24,
    alignContent: "start",
  },
  h1: {
    fontSize: "clamp(40px, 5.2vw, 60px)",
    lineHeight: 1.02,
    fontWeight: 600,
    letterSpacing: "-0.045em",
    maxWidth: "12ch",
  },
  sub: {
    fontSize: 17,
    lineHeight: 1.55,
    color: color.muted,
    maxWidth: "40ch",
  },
  link: {
    color: color.text,
    textDecorationLine: "underline",
    textDecorationColor: color.raised,
    textDecorationThickness: 1,
    textUnderlineOffset: "0.22em",
    transitionProperty: "text-decoration-color",
    transitionDuration: "160ms",
    ":hover": {
      textDecorationColor: color.orange,
    },
  },
  mint: {
    color: color.mint,
  },
  orange: {
    color: color.orange,
  },
  controls: {
    display: "grid",
    gap: 14,
    paddingTop: 8,
  },
  figure: {
    margin: 0,
    display: "grid",
    gap: 18,
    minWidth: 0,
  },
  caption: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 12,
  },
  captionText: {
    fontSize: 13,
    color: color.faint,
  },
  h2: {
    fontSize: "clamp(28px, 4vw, 40px)",
    lineHeight: 1.08,
    fontWeight: 600,
    letterSpacing: "-0.035em",
  },
  h3: {
    fontSize: 15,
    lineHeight: "22px",
    fontWeight: 500,
    letterSpacing: "-0.01em",
  },
  body: {
    fontSize: 15,
    lineHeight: 1.55,
    color: color.muted,
  },
  note: {
    fontSize: 13,
    lineHeight: 1.55,
    color: color.faint,
  },
  files: {
    display: "grid",
    gap: 32,
  },
  fileGrid: {
    display: "grid",
    gridTemplateColumns: {
      default: "1fr 1fr",
      [narrow]: "1fr",
    },
    gap: 16,
  },
  fileCol: {
    display: "grid",
    alignContent: "start",
    gap: 12,
    padding: 24,
    borderRadius: 16,
    backgroundColor: color.canvas,
    boxShadow: `inset 0 0 0 1px ${color.selection}`,
  },
  downloads: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
  },
  download: {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    height: 36,
    paddingInline: 12,
    borderRadius: 9,
    backgroundColor: {
      default: color.bar,
      "@media (hover: hover)": { ":hover": color.input },
    },
    boxShadow: `inset 0 0 0 1px ${color.border}`,
    color: color.text,
    fontFamily: font.mono,
    fontSize: 13,
    textDecoration: "none",
    transitionProperty: "background-color",
    transitionDuration: "140ms",
  },
  downloadIcon: {
    width: 16,
    height: 16,
    color: color.orange,
  },
  footer: {
    display: "grid",
    gap: 6,
    paddingBlock: 32,
    paddingBottom: "calc(32px + env(safe-area-inset-bottom))",
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: color.selection,
    fontSize: 13,
    lineHeight: 1.6,
    color: color.faint,
  },
  footLink: {
    color: color.muted,
    textDecorationLine: "underline",
    textDecorationColor: color.border,
    textUnderlineOffset: "0.22em",
    ":hover": {
      color: color.text,
    },
  },
})
