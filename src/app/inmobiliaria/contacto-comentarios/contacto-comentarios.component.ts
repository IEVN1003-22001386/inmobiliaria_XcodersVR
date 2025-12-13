import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { InmobiliariaService } from '../inmobiliaria.service';

@Component({
  selector: 'app-contacto-comentarios',
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './contacto-comentarios.component.html',
  styleUrl: './contacto-comentarios.component.css'
})
export default class ContactoComentariosComponent {
  
  id_usuario: number = 0;
  id_propiedad: number = 0;
  fecha: string = '';
  hora: string = '';


  mensajeError = '';
  mensajeExito = '';

  constructor(public inmobiliariaService: InmobiliariaService,
     private router: Router) {}



  agendar() {

    const datos = {
      id_usuario: this.id_usuario,
      id_propiedad: this.id_propiedad,
      fecha: this.fecha,
      hora: this.hora,
    };

    // this.inmobiliariaService.agendarCita(datos).subscribe({
    //   next: (resp) => {
    //     this.mensajeExito = "Cita registrada correctamente";
    //     this.mensajeError = "";
    //     alert("Cita registrada correctamente");
    //     // console.log("Respuesta del servidor:", resp);
    //   },
    //   error: (err) => {
    //     this.mensajeError = err.error?.message || "Error al registrar";
    //     console.error(err);
    //   }
    // });
  }
}
