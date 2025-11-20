import { get } from "svelte/store"
import { accessibilityStore } from "./accessibilityStore"

export function useAccessibility() {
    const store = get(accessibilityStore)

    if (!store.accessibility) {
        throw new Error("Accessibility is not initialized. Wrap with <AccessibilityProvider token=\"...\" />.")
    }

    return store
}
