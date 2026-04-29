export type Mueble = {
    nombre: string;
    descripcion: string;
    foto: string;
    enlace: string;
    medidas: string;
    acabado: string;
    estado: 'Comprado' | 'En proceso' | 'Pendiente';
};