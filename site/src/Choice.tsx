import * as stylex from "@stylexjs/stylex"
import { Field, FieldDescription, FieldLabel } from "@ui-sdk/solid/field"
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from "@ui-sdk/solid/segmented-control"
import { For, Show } from "solid-js"
import { color, ease, font } from "./tokens.stylex"

type Option<T extends string> = { value: T; label: string }

type Props<T extends string> = {
  label: string
  value: T
  options: Option<T>[]
  onChange: (value: T) => void
  description?: string
  align?: "start" | "end"
}

export function Choice<T extends string>(props: Props<T>) {
  return (
    <Field {...stylex.attrs(styles.field, props.align === "end" && styles.end)}>
      <FieldLabel {...stylex.attrs(styles.label)}>{props.label}</FieldLabel>
      <SegmentedControl
        {...stylex.attrs(styles.control)}
        value={props.value}
        onValueChange={(next) => next && props.onChange(next as T)}
      >
        <SegmentedControlIndicator {...stylex.attrs(styles.indicator)} />
        <For each={props.options}>
          {(option) => (
            <SegmentedControlItem {...stylex.attrs(styles.item)} value={option.value}>
              {option.label}
            </SegmentedControlItem>
          )}
        </For>
      </SegmentedControl>
      <Show when={props.description}>
        <FieldDescription {...stylex.attrs(styles.description)}>{props.description}</FieldDescription>
      </Show>
    </Field>
  )
}

const styles = stylex.create({
  field: {
    display: "grid",
    gridTemplateColumns: "72px auto",
    alignItems: "center",
    columnGap: 16,
    rowGap: 6,
    justifyContent: "start",
  },
  end: {
    justifyContent: "end",
  },
  label: {
    fontFamily: font.mono,
    fontSize: 13,
    color: color.faint,
    letterSpacing: "-0.01em",
  },
  control: {
    position: "relative",
    display: "inline-flex",
    isolation: "isolate",
    justifySelf: "start",
    padding: 3,
    borderRadius: 11,
    backgroundColor: color.bar,
    boxShadow: `inset 0 0 0 1px ${color.selection}`,
  },
  indicator: {
    position: "absolute",
    zIndex: -1,
    top: "var(--segmented-control-indicator-top)",
    left: "var(--segmented-control-indicator-left)",
    width: "var(--segmented-control-indicator-width)",
    height: "var(--segmented-control-indicator-height)",
    borderRadius: 8,
    backgroundColor: color.raised,
    opacity: {
      default: 0,
      ":is([data-visible])": 1,
    },
    transitionProperty: {
      default: "left, width",
      ":is([data-activation-direction='none'])": "none",
      "@media (prefers-reduced-motion: reduce)": "none",
    },
    transitionDuration: "240ms",
    transitionTimingFunction: ease.out,
  },
  item: {
    appearance: "none",
    borderWidth: 0,
    borderStyle: "none",
    margin: 0,
    backgroundColor: "transparent",
    paddingBlock: 7,
    paddingInline: 14,
    borderRadius: 8,
    fontFamily: font.sans,
    fontSize: 14,
    lineHeight: "20px",
    fontWeight: 500,
    letterSpacing: "-0.01em",
    cursor: "pointer",
    userSelect: "none",
    color: {
      default: color.muted,
      ":is([data-checked])": color.text,
      "@media (hover: hover)": { ":hover": color.text },
    },
    transitionProperty: "color",
    transitionDuration: "160ms",
  },
  description: {
    gridColumn: 2,
    fontSize: 13,
    lineHeight: "18px",
    color: color.faint,
  },
})
