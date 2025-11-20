<script lang="ts">
    import { onMount } from 'svelte';
    import { initAccessibility, accessibilityStore } from './accessibilityStore';
    import { get } from 'svelte/store';

    export let token: string;
    export let onReady: (widget: any) => void;

    onMount(async () => {
        await initAccessibility(token);
        const accessibility = get(accessibilityStore).accessibility;
        if (onReady) onReady(accessibility);
    });
</script>

<slot />
