<script lang="ts">
    import { onMount } from "svelte"
    import { initAccessibility } from "./accessibilityStore"

    export let token: string

    onMount(() => {
        initAccessibility(token)
    })
</script>

<slot />
