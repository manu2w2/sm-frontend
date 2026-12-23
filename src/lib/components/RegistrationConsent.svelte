<script lang="ts">
    let { accepted = $bindable(), rulesUrl }: { accepted: boolean; rulesUrl?: string | null } = $props();
    const rules = "reglamento y protocolo del SMMUN";
    const url = $derived(typeof rulesUrl === "string" ? rulesUrl.trim() : "");
    const hasLink = $derived(/^(?:https?:\/\/|\/(?!\/))\S+$/i.test(url));
</script>

<label class="consent">
    <input id="consent" type="checkbox" bind:checked={accepted} required />
    Confirmo que los datos son correctos y me comprometo a respetar el
    {#if hasLink}<a href={url} target="_blank" rel="noopener">{rules}</a>{:else}{rules}{/if}.
</label>
