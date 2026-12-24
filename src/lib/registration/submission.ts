type SubmissionStatus = { state: "pending" | "rejected" } | { state: "received"; folio: string; waitlisted: boolean };

export function validRegistrationStatus(status: unknown) {
    if (!status || typeof status !== "object" || !("open" in status)) return false;
    return status.open === false || (status.open === true && "edition" in status
        && typeof status.edition === "string" && status.edition.trim().length > 0);
}

export function validConfirmation(result: unknown, faculty: boolean) {
    return !!result && typeof result === "object" && "folio" in result
        && typeof result.folio === "string" && result.folio.trim().length > 0
        && (faculty || ("waitlisted" in result && typeof result.waitlisted === "boolean"));
}

export async function submissionStatus(api: string | undefined, key: string, faculty: boolean): Promise<SubmissionStatus> {
    if (!api) throw new Error("unavailable");
    const response = await fetch(api + "/submission-status", {
        method: "POST", headers: { "Idempotency-Key": key }, cache: "no-store", signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error("unavailable");
    const result = await response.json();
    if (result?.state === "pending" || result?.state === "rejected") return result;
    if (result?.state === "received" && validConfirmation(result, faculty)) {
        return { state: "received", folio: result.folio, waitlisted: !faculty && result.waitlisted };
    }
    throw new Error("unavailable");
}
