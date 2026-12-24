import type { PageLoad } from "./$types";
import { registroConfig } from "#lib/data/registro.ts";

export const load: PageLoad = () => ({
    title: `Reglamento de faculty | ${registroConfig.edicion}`,
    description: `Tarifas, política de equidad, uso de imagen y condiciones académicas para Faculty Advisors de ${registroConfig.edicion}.`
});
