import type { PageLoad } from "./$types";
import { nombreEdicion, registroConfig } from "#lib/data/registro.ts";

export const load: PageLoad = () => {
    return {
        title: `Registro de Faculty | ${registroConfig.edicion}`,
        description: `Formulario de registro de Faculty Advisors para ${nombreEdicion}.`
    };
};
