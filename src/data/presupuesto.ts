import type Banos from "../pages/banos.astro";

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
    banos: {
        nombre: "Baños",
        partidasIncluidas: [
            {
                concepto: "Alicatado cerámico gres porcelánico 30x60",
                cantidad: 72.96,
                unidad: "m2",
                precioUnitario: 55.05,
                total: 4014.53,
            },
            {
                concepto: "Plato de ducha resina 120x80 cm con grifería",
                cantidad: 3,
                unidad: "uds",
                precioUnitario: 180,
                total: 540,
            },
            {
                concepto: "Lavabo semiempotrado con mueble y grifería",
                cantidad: 5,
                unidad: "uds",
                precioUnitario: 140,
                total: 700,
            },
            {
                concepto: "Inodoro tanque bajo porcelana vitrificada",
                cantidad: 3,
                unidad: "uds",
                precioUnitario: 220,
                total: 660,
            }
        ],
        total: 5914.53,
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
