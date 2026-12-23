<script lang="ts">
    import RegistrationCopy from "./RegistrationCopy.svelte";
    let { folio, faculty = false }: { folio: string; faculty?: boolean } = $props();
</script>

<div class="folio">
    <strong>{faculty ? "Folio de faculty" : "Folio de la solicitud"}</strong>
    <div class="copy-row">
        <code>{folio}</code>
        <RegistrationCopy value={folio} label="folio" />
    </div>
    <small>{faculty ? "Guarda este folio para consultas y ampliaciones." : "Guarda este folio para cualquier consulta o aclaración."}</small>
</div>

<style>
    .copy-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: .5rem; }
    .copy-row code { min-width: 0; }
</style>
