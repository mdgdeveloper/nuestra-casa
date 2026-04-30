type Unidad = "m2" | "ml" | "uds" | "importe_fijo";

type PartidaPresupuesto = {
    concepto: string;
    cantidad: number;
    unidad: Unidad;
    precioUnitario: number;
    total: number;
};

type PresupuestoEstancia = {
    nombre: string;
    partidasIncluidas: PartidaPresupuesto[];
    total: number;
};

export const presupuestosPorEstancia: Record<string, PresupuestoEstancia> = {
    cocina: {
        nombre: "Cocina",
        partidasIncluidas: [
            {
                concepto: "Alicatado ceramico",
                cantidad: 25.5,
                unidad: "m2",
                precioUnitario: 55.05,
                total: 1403.78,
            },
            {
                concepto: "Mobiliario de cocina + isla + lavadero",
                cantidad: 12.2,
                unidad: "ml",
                precioUnitario: 1100,
                total: 13420,
            },
            {
                concepto: "Encimera Silestone Negro Tebas",
                cantidad: 9.5,
                unidad: "ml",
                precioUnitario: 210,
                total: 1995,
            },
            {
                concepto: "Campana extractora",
                cantidad: 1,
                unidad: "importe_fijo",
                precioUnitario: 520,
                total: 520,
            },
            {
                concepto: "Fregaderos porcelanicos",
                cantidad: 2,
                unidad: "uds",
                precioUnitario: 105,
                total: 210,
            },
        ],
        total: 17548.78,
    },
    salon: {
        nombre: "Salon",
        partidasIncluidas: [],
        total: 0,
    },
    habitacion: {
        nombre: "Habitacion",
        partidasIncluidas: [
            {
                concepto: "Armario 4 hojas",
                cantidad: 1,
                unidad: "importe_fijo",
                precioUnitario: 1480,
                total: 1480,
            },
        ],
        total: 1480,
    },
    bano: {
        nombre: "Bano",
        partidasIncluidas: [],
        total: 0,
    },
    pasillo: {
        nombre: "Pasillo",
        partidasIncluidas: [],
        total: 0,
    },
    lavadero: {
        nombre: "Lavadero",
        partidasIncluidas: [],
        total: 0,
    },
    terraza: {
        nombre: "Terraza",
        partidasIncluidas: [],
        total: 0,
    },
    dormitorio: {
        nombre: "Dormitorio",
        partidasIncluidas: [
            {
                concepto: "Vestidor a medida",
                cantidad: 1,
                unidad: "importe_fijo",
                precioUnitario: 1440,
                total: 1440,
            },
        ],
        total: 1440,
    }
};
