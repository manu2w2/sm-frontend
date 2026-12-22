import type { Load } from "@sveltejs/kit";
import { nombreEdicion, registroConfig } from "#lib/data/registro.ts";

export const load: Load = () => {
    return {
        title: `Registro confirmado | ${registroConfig.edicion}`,
        description: `Confirmación de registro para ${nombreEdicion}.`
    };
};
