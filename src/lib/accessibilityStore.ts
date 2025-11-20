import { writable } from "svelte/store";
import {accessibility} from "@dockcodes/accessibility-widget";

export const accessibilityStore = writable({
    accessibility: null as typeof accessibility | null,
    ready: false
});

export async function initAccessibility(token: string) {
    await accessibility.init(token);
    accessibilityStore.set({
        accessibility,
        ready: true
    });
}
