import { validRegistrationStatus } from "./submission.ts";

export type Option = {
    id: string; name: string; abbreviation: string; emoji: string; type: string;
    committee: string; committeeName: string; committeeEmoji: string;
};
export type RegistrationStatus = { open: false } | {
    open: true; edition: string; startsOn: string; amount: number | null; instructions: string; clabe?: string | null;
    financeEmail: string; rulesUrl?: string | null; privacyUrl: string; rulesVersion: string;
    consentVersion: string; hasCapacity: boolean; options: Option[];
};

export const delegationApi = import.meta.env.VITE_DELEGATION_API_URL?.replace(/\/$/, "");

export async function delegationRequest(path: string, init?: RequestInit) {
    if (import.meta.env.VITE_ENABLE_REGISTRATION !== "true" || !delegationApi) {
        if (path.startsWith("status")) return { open: false };
        throw new Error("unavailable");
    }
    const response = await fetch(delegationApi + "/" + path, { ...init, signal: AbortSignal.timeout(35_000) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? "unavailable");
    if (path.startsWith("status") && !validRegistrationStatus(result)) throw new Error("unavailable");
    return result;
}

export async function delegationStatus(people: number): Promise<RegistrationStatus> {
    const status: RegistrationStatus = await delegationRequest("status?people=" + people);
    const required = ["id", "committee", "committeeName", "committeeEmoji", "name", "abbreviation", "emoji"] as const;
    if (status.open && (!Array.isArray(status.options) || status.options.some(option =>
        required.some(key => typeof option?.[key] !== "string" || !option[key].trim())))) {
        throw new Error("unavailable");
    }
    return status;
}

export const fields = [
    ["firstName", "Nombre(s)", "text", "given-name"], ["lastName", "Apellido(s)", "text", "family-name"],
    ["birthDate", "Fecha de nacimiento", "date"], ["email", "Correo electrónico", "email"],
    ["phone", "Número de celular", "tel"], ["school", "Nombre completo de tu escuela de procedencia", "text", "organization"],
    ["level", "Escolaridad", "select"],
    ["emergencyName", "En caso de emergencia, ¿a quién podemos contactar?", "text", "name"], ["emergencyRelation", "Parentesco", "text"],
    ["emergencyPhone", "Celular", "tel"],
    ["specificNeeds", "¿Tienes alguna necesidad específica que debamos conocer?", "textarea"]
] as const;
export const levels = ["Secundaria", "Preparatoria/bachillerato", "Técnico superior universitario",
    "Universidad/licenciatura", "Maestría", "Doctorado", "Otro equivalente"];
export const todayInMexico = () => new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Mexico_City", year: "numeric", month: "2-digit", day: "2-digit"
}).format(new Date());
export const yearsEarlier = (value: string, years: number) =>
    String(Number(value.slice(0, 4)) - years).padStart(4, "0") + value.slice(4);
