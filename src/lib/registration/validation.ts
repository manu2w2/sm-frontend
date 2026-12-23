import { registroConfig } from '../data/registro';

export function isValidEmail(value: string): boolean {
    const email = value.trim();
    if (email.length > 254) return false;
    const parts = email.split('@');
    if (parts.length !== 2) return false;
    const [local, domain] = parts;
    const labels = domain.split('.');
    return local.length <= 64 && /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local) && !local.startsWith('.') && !local.endsWith('.') && !local.includes('..')
        && labels.length > 1 && labels.every(label => /^[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?$/i.test(label) && label.length <= 63)
        && /^(?:[A-Z]{2,}|xn--[A-Z0-9-]+)$/i.test(labels.at(-1) ?? '');
}

export function validReceiptType(file: File): string | undefined {
    const extension = file.name.toLowerCase().match(/\.(pdf|jpe?g|png|webp)$/)?.[0];
    if (!extension || !file.size || file.size > 10_000_000) return;
    const types = registroConfig.comprobante.mimeTypesPorExtension[extension];
    if (file.type && file.type !== 'application/octet-stream' && !types.includes(file.type)) return;
    return types[0];
}

export function validateReceipt(file?: File | null): string {
    if (!file) return 'Adjunta tu comprobante de pago.';
    if (!validReceiptType(file)) {
        return 'Selecciona un PDF, JPG, PNG o WEBP válido de hasta 10 MB.';
    }
    return '';
}
