export type Confirmation = { folio: string; waitlisted: boolean; receivedOn: string | undefined };
type SubmissionStatus = { state: "pending" | "rejected" } | ({ state: "received" } & Confirmation);

export function validRegistrationStatus(status: unknown) {
    if (!status || typeof status !== "object" || !("open" in status)) return false;
    return status.open === false || (status.open === true && "edition" in status
        && typeof status.edition === "string" && status.edition.trim().length > 0);
}

export function readConfirmation(result: unknown, faculty: boolean): Confirmation | undefined {
    if (!result || typeof result !== "object" || !("folio" in result)
        || typeof result.folio !== "string" || !result.folio.trim()) return;
    const waitlisted = faculty ? false : "waitlisted" in result ? result.waitlisted : undefined;
    if (typeof waitlisted !== "boolean") return;

    // Una fecha inválida impide emitir el acuse, pero el folio sigue confirmado.
    const date = "receivedOn" in result ? result.receivedOn : undefined;
    const receivedOn = typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
        && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().startsWith(date) ? date : undefined;
    return { folio: result.folio, waitlisted, receivedOn };
}

export async function submissionStatus(api: string | undefined, key: string, faculty: boolean): Promise<SubmissionStatus> {
    if (!api) throw new Error("unavailable");
    const response = await fetch(api + "/submission-status", {
        method: "POST", headers: { "Idempotency-Key": key }, cache: "no-store", signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error("unavailable");
    const result = await response.json();
    if (result?.state === "pending" || result?.state === "rejected") return result;
    if (result?.state === "received") {
        const confirmation = readConfirmation(result, faculty);
        if (confirmation) return { state: "received", ...confirmation };
    }
    throw new Error("unavailable");
}
