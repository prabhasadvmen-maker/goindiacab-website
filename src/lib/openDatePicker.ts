import type { MouseEvent } from "react"

// Opens the native calendar when the click lands anywhere on the field, not only on its small icon.
export function openDatePicker(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget
  const input = el instanceof HTMLInputElement ? el : el.querySelector<HTMLInputElement>('input[type="date"]')
  try {
    input?.showPicker()
  } catch {
    // Older browsers, or the picker is not allowed here: the field still works as a normal date input.
  }
}
