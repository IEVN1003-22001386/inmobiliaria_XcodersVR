export interface Usuarios {
    id_propiedad?: number;
    nombre: string;
    email: string;
    contrasena: string;
    telefono?: string;
    rol?: string;
}

export interface Login {
    nombre: string;
    contrasena: string;
}

export interface CitaAgendar {
    id_usuario: number;
    id_propiedad: number;
    nombreCliente: string;
    email: string;
    telefono: string;
    notas: string;
    fecha: string;
    hora: string;

}

export interface CitasAgendadas {
  id_cita: number;
  id_usuario: number;
  id_propiedad: number;
  nombreCliente: string;
  email: string;
  telefono: string;
  notas: string;
  fecha: string | null; 
  hora: string;
  estado: string;

}



