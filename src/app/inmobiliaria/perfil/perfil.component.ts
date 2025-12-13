import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // ← SOLO ESTOS
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.css']
})
export default class PerfilComponent implements OnInit {
  // Datos del usuario (simulados, como en alumnos)
  usuario = {
    id_usuario: 1,
    nombre: 'Usuario Ejemplo',
    email: 'usuario@ejemplo.com',
    telefono: '555-1234',
    avatar_url: '',
    fecha_registro: '2024-01-01'
  };

  // Para edición (igual que en editar alumno)
  modoEdicion = false;
  usuarioEditado = { ...this.usuario };

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Simular carga de datos (como en alumnos)
    this.cargarPerfil();
  }

  cargarPerfil(): void {
    // En el proyecto real, aquí iría una llamada HTTP
    console.log('Cargando perfil...');
    // Datos de ejemplo (igual que en alumnos)
    this.usuario = {
      id_usuario: 1,
      nombre: 'Juan Pérez',
      email: 'juan@ejemplo.com',
      telefono: '555-1234',
      avatar_url: '',
      fecha_registro: '2024-01-15'
    };
    this.usuarioEditado = { ...this.usuario };
  }

  // Métodos simples (igual que en alumnos)
  activarEdicion(): void {
    this.modoEdicion = true;
    this.usuarioEditado = { ...this.usuario };
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.usuarioEditado = { ...this.usuario };
  }

  guardarCambios(): void {
    // Simular guardado (igual que en alumnos)
    console.log('Guardando cambios:', this.usuarioEditado);
    this.usuario = { ...this.usuarioEditado };
    this.modoEdicion = false;
    alert('Perfil actualizado');
  }

  cerrarSesion(): void {
    // Simple redirección (igual que en alumnos)
    this.router.navigate(['/inmobiliaria/login']);
  }
}