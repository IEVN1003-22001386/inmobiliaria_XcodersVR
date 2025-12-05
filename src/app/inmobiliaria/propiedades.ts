export interface Propiedad {
    id_propiedad: number;
    titulo: string;
    descripcion: string;
    precio: number;
    direccion: string;
    ciudad: string;
    tipo: string;
    imagen: string;
    estado: string;
}

export interface Usuario {
    id_usuario: number;
    nombre: string;
    email: string;
    rol: string;
}

export interface Cita {
    id_cita: number;
    id_usuario: number;
    id_propiedad: number;
    fecha: string;
    hora: string;
    estado: string;
    notas?: string;
}