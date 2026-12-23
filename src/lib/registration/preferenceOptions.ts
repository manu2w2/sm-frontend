import type { Option } from "./delegations";

export type PreferenceOption = {
    value: string;
    label: string;
    abbreviation?: string;
    alias?: string;
    emoji: string;
    group?: string;
};

export function searchKey(text: string) {
    return text.normalize("NFD").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
}

export function splitMatch(text: string, key: string) {
    const start = key ? searchKey(text).indexOf(key) : -1;
    if (start === -1) return;

    // Ubica la coincidencia en el texto original para conservar acentos, espacios y guiones.
    const letters = [...text.matchAll(/[\p{L}\p{N}]\p{M}*/gu)];
    const first = letters[start];
    const last = letters[start + key.length - 1];
    if (!first || !last) return;
    const end = last.index + last[0].length;
    return [text.slice(0, first.index), text.slice(first.index, end), text.slice(end)];
}

const groups: Record<string, string> = {
    sponsors: "Sponsors", escuderias: "Escuderías", pilotos: "Pilotos",
    casas: "Casas de Alta Costura", sindicatos: "Sindicatos",
    disenadores_emergentes: "Diseñadoras y empresas emergentes", activistas: "Activistas",
    ongs: "Organizaciones no gubernamentales", agencias_onu: "Agencias de las Naciones Unidas",
    jefes_estado: "Jefes de Estado"
};

export function committeeOption(option: Option): PreferenceOption {
    return {
        value: option.committee,
        label: option.committeeName,
        abbreviation: option.committee,
        emoji: option.committeeEmoji
    };
}

export function delegationOption(option: Option): PreferenceOption {
    return {
        value: option.id,
        label: option.name,
        alias: option.abbreviation,
        emoji: option.emoji,
        group: Object.hasOwn(groups, option.type) ? groups[option.type] : undefined
    };
}
