import { get } from "svelte/store";
import { accessibilityStore } from "./accessibilityStore";

export function useAccessibility() {
    const state = get(accessibilityStore);

    if (!state.accessibility) {
        throw new Error(
            'Accessibility is not initialized. Wrap your app with <AccessibilityProvider token="..." />.'
        );
    }

    return state;
}
