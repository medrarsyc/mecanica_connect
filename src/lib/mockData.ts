export interface Machine {
    id: number;
    name: string;
    serial: string;
    hours: number;
    zone: string;
    status: "CRÍTICO" | "PENDIENTE" | "OK";
    lastRevisionDays: number;
}

export const machines: Machine[] = [
    {
        id: 1,
        name: "EXCAVADORA CAT 320 GC",
        serial: "CAT-320-2019-001",
        hours: 8450,
        zone: "Zona Norte",
        status: "CRÍTICO",
        lastRevisionDays: 47,
    },
    {
        id: 2,
        name: "CARGADOR KOMATSU WA380",
        serial: "KOM-380-2021-042",
        hours: 3120,
        zone: "Taller Principal",
        status: "PENDIENTE",
        lastRevisionDays: 12,
    },
    {
        id: 3,
        name: "MOTONIVELADORA JD 672G",
        serial: "JD-672-2022-015",
        hours: 1200,
        zone: "Zona Sur",
        status: "OK",
        lastRevisionDays: 5,
    },
];

export const mockAiResponse = {
    warning: "PRECAUCIÓN DE SEGURIDAD: Despresurizar antes de intervenir",
    diagnosis: "Posible falla en sellos de válvulas del circuito hidráulico principal",
    steps: [
        { id: "01", text: "Verificar presión en G1", expected: "Valor esperado: 340 bar" },
        { id: "02", text: "Inspeccionar sellos en brazo", expected: "Buscar fugas externas" },
        { id: "03", text: "Revisar nivel aceite hidráulico", expected: "Nivel normal: entre marcas" },
    ],
    reference: "Manual Cat C7 · Sec. 4 · p.112",
};
