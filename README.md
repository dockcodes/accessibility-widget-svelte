# @dockcodes/accessibility-widget-svelte

Check our [Accessibility Widget](https://wcag.dock.codes/#wcag-open).

### Installation

```bash
npm install @dockcodes/accessibility-widget-svelte
```
or
```bash
yarn add @dockcodes/accessibility-widget-svelte
```

### Usage
App.svelte
```sveltehtml
<script>
    import { AccessibilityProvider } from "@dockcodes/accessibility-widget-svelte"
    import Demo from "./Demo.svelte"
</script>

<AccessibilityProvider token="YOUR_TOKEN">
    <Demo />
</AccessibilityProvider>
```
Demo.svelte
```sveltehtml
<script lang="ts">
    import { useAccessibility } from "@dockcodes/accessibility-widget-svelte"

    const { accessibility, ready } = useAccessibility()

    $: if (ready) {
        accessibility.onMenuOpen(() => console.log("Menu opened!"))
    }
</script>

{#if !ready}
    <p>Widget loading…</p>
{:else}
<div style="padding:20px">
    <h1>Demo Accessibility Widget</h1>

    <button on:click={() => accessibility.setContrast(true)}>Enable contrast</button>
    <button on:click={() => accessibility.toggleInvertColors()}>Invert colors</button>
    <button on:click={() => accessibility.setFontSize(4)}>Large font</button>
    <button on:click={() => accessibility.setLanguage("en")}>EN</button>
    <button on:click={() => accessibility.resetAll()}>Reset</button>
</div>
{/if}
```
You may also subscribe directly:
```ts
import { accessibilityStore } from "@dockcodes/accessibility-widget-svelte"

$: ({ accessibility, ready } = $accessibilityStore)
```
### Base package
👉  [@dockcodes/accessibility-widget](https://www.npmjs.com/package/@dockcodes/accessibility-widget)

### 🔑 Get Your Free Widget Token
👉 https://wcag.dock.codes/my-account/tokens/

### 🤝 Contributing
Contributions are welcome!
If you find a bug or want to improve the library, please open an issue or pull request on
👉 [GitHub](https://github.com/dockcodes/accessibility-widget-react/issues)
