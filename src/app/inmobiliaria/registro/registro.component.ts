import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export default class RegistroComponent {
  nombre: string = '';
  email: string = '';
  contrasena: string = '';
  confirmarContrasena: string = '';
  telefono: string = '';
  rol: string = '';


  passwordMismatch = false;
  mensajeError = '';
  mensajeExito = '';

  constructor(public inmobiliariaService: InmobiliariaService,
     private router: Router) {}

  validarPasswords() {
    if (!this.contrasena || !this.confirmarContrasena) {
      this.passwordMismatch = false;
      return;
    }

    this.passwordMismatch = this.contrasena !== this.confirmarContrasena;
  }

  registrar() {

    if (this.passwordMismatch) {
      this.mensajeError = "Las contraseñas no coinciden";
      return;
    }

    const datos = {
      nombre: this.nombre,
      email: this.email,
      contrasena: this.contrasena,
      telefono: this.telefono,
      rol: this.rol,
    };

    this.inmobiliariaService.registroUsuario(datos).subscribe({
      next: (resp) => {
        this.mensajeExito = "Usuario registrado correctamente";
        this.mensajeError = "";
        alert('Usuario' + this.nombre+ "registrado correctamente");
        // console.log("Respuesta del servidor:", resp);
      },
      error: (err) => {
        this.mensajeError = err.error?.message || "Error al registrar";
        console.error(err);
      }
    });
  }
}
