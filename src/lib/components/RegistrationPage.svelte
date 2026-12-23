<script lang="ts">
    import { beforeNavigate } from "$app/navigation";
    import type { Snippet } from "svelte";
    import TituloRegistro from "#lib/components/TituloRegistro.svelte";
    import "#lib/styles/our-spark-tokens.css";
    import "#lib/styles/our-spark-typography.css";
    import "#lib/styles/registration-page.css";

    let { title, children, active }: { title: string; children: Snippet; active: boolean } = $props();
    let changed = false;

    beforeNavigate(({ type, cancel }) => {
        if (!active || !changed) return;
        if (type === "leave" || !window.confirm("Si sales ahora, perderás los datos del registro. ¿Quieres salir?")) cancel();
    });
</script>

<div class="our-spark registration-page">
    <TituloRegistro compact text={title} tagline="" />
    <div id="registro" role="region" aria-label={title} tabindex="-1" class="registration-content" oninput={() => changed = true}>
        {@render children()}
    </div>
</div>
