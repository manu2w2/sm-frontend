import { validRegistrationStatus } from "./submission.ts";

export type FacultyStatus = { open: false } | {
    open: true; edition: string; unitAmount: number; instructions: string; clabe?: string | null;
    facultyRulesUrl?: string | null; privacyUrl: string;
};

export const facultyApi = import.meta.env.VITE_FACULTY_API_URL?.replace(/\/$/, "");

export async function facultyStatus(): Promise<FacultyStatus> {
    if (import.meta.env.VITE_ENABLE_REGISTRATION !== "true" || !facultyApi) return { open: false };
    const res = await fetch(facultyApi + "/status", { cache: "no-store", signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error("unavailable");
    const status: FacultyStatus = await res.json();
    if (!validRegistrationStatus(status)) throw new Error("unavailable");
    return status;
}

export async function submitFaculty(body: FormData, key: string) {
    if (import.meta.env.VITE_ENABLE_REGISTRATION !== "true" || !facultyApi) throw new Error("unavailable");
    const response = await fetch(facultyApi + "/submit", {
        method: "POST", headers: { "Idempotency-Key": key }, body, signal: AbortSignal.timeout(45000)
    });
    const result: { folio?: string; receivedOn?: string; error?: string; field?: string; status?: FacultyStatus } = await response.json();
    if (!response.ok && !result.error) throw new Error("unavailable");
    return result;
}
