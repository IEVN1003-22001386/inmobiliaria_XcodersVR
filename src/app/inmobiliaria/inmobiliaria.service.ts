// CORREGIDO: inmobiliaria.service.ts
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cita, Propiedad, Usuario } from './propiedades';
import { CitaAgendar, CitasAgendadas, Login, Usuarios } from './login-model';

@Injectable({
  providedIn: 'root'
})
export class InmobiliariaService {
  private apiUrl = 'http://127.0.0.1:5000'; // SIN /propiedades al final

  constructor(private http: HttpClient) {}

  // PROPIEDADES CRUD
  public getPropiedades(): Observable<{propiedades: Propiedad[], mensaje: string, exito: boolean}> {
    return this.http.get<{propiedades: Propiedad[], mensaje: string, exito: boolean}>(`${this.apiUrl}/propiedades`);
  }

  agregarPropiedad(datos: Propiedad) {
    return this.http.post(`${this.apiUrl}/propiedades`, datos);
  }

  public getPropiedad(id: number): Observable<{propiedad: Propiedad, mensaje: string, exito: boolean}> {
    return this.http.get<{propiedad: Propiedad, mensaje: string, exito: boolean}>(`${this.apiUrl}/propiedades/${id}`);
  }

  modificarPropiedad(id: number, datos: Propiedad) {
    return this.http.put(`${this.apiUrl}/propiedades/${id}`, datos);
  }

  public eliminarPropiedad(id: number): Observable<{mensaje: string, exito: boolean}> {
    return this.http.delete<{mensaje: string, exito: boolean}>(`${this.apiUrl}/propiedades/${id}`);
  }

  // FAVORITOS (rutas corregidas)
  public getFavoritos(usuarioId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/favoritos/${usuarioId}`);
  }

  agregarFavorito(datos: any) {
    return this.http.post(`${this.apiUrl}/favoritos/agregar`, datos);
  }

  public eliminarFavorito(favoritoId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/favoritos/eliminar/${favoritoId}`);
  }

  //Usuarios CRUD
  login(datos: Login) {
    return this.http.post(`${this.apiUrl}/login`, datos);
  }

  registroUsuario(datos: Usuarios) {
    return this.http.post(`${this.apiUrl}/registrar`, datos);
  }

  //Citas
  agendarCita(datos: CitaAgendar) {
    return this.http.post(`${this.apiUrl}/citas/agendar`, datos);
  }

  citasAgendadas(): Observable<CitasAgendadas[]> {
    return this.http.get<CitasAgendadas[]>(`${this.apiUrl}/citas`);
  }
}