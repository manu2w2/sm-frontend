const whatsappMessage = `Hola, mi *nombre* es:

*Tengo dudas sobre:*
[] Delegación oficial
[] Datos personales
[] Comités y/o países
[] Proceso de pago
`;

const comprobanteMimeTypesByExtension: Record<string, readonly string[]> = {
    ".pdf": ["application/pdf"],
    ".png": ["image/png"],
    ".jpg": ["image/jpeg", "image/jpg", "image/pjpeg"],
    ".jpeg": ["image/jpeg", "image/jpg", "image/pjpeg"],
    ".webp": ["image/webp"],
    ".heic": ["", "application/octet-stream", "image/heic", "image/heif", "image/heic-sequence"],
    ".heif": ["", "application/octet-stream", "image/heif", "image/heic", "image/heif-sequence"]
};

const whatsappNumber = "529999033025";

// Fuente única para los datos que cambian entre convocatorias y ediciones.
export const registroConfig = {
    edicion: "SMMUN 2027",
    anio: 2027,
    lema: "Our Spark",
    nombreOrganizacion: "Modelo de Naciones Unidas del Sureste Mexicano",

    participantes: {
        edadMinima: 11,
        edadMaxima: 26,
        minimoDelegacionOficial: 4
    },

    comprobante: {
        mimeTypesPorExtension: comprobanteMimeTypesByExtension
    },

    contactos: {
        secretariaGeneral: "secretariageneral@smmun.com",
        contacto: "contacto@smmun.com",
        finanzas: "secretariadefinanzas@smmun.com",
        reglamento: "secretariageneral.smmun@gmail.com",
        whatsapp: {
            numero: whatsappNumber,
            visible: "+52 999 903 3025",
            mensaje: whatsappMessage,
            url: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
        }
    }
} as const;

export const nombreEdicion = `${registroConfig.edicion} — ${registroConfig.lema}`;
export const etiquetaEdicion = `${registroConfig.edicion} - ${registroConfig.lema}`;
