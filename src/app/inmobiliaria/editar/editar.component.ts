import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { Propiedad } from '../propiedades';

@Component({
  selector: 'app-editar',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './editar.component.html',
  styleUrls: ['./editar.component.css']
})
export default class EditarComponent implements OnInit {
  // VARIABLES EXACTAMENTE IGUALES que en editar.component.ts de alumnos
  dataSource: any = [];
  tem: any;
  
  // Objeto con la interface - IGUAL que en alumnos
  regPropiedad: Propiedad = {
    id_propiedad: 0,
    titulo: '',
    descripcion: '',
    precio: 0,
    direccion: '',
    ciudad: '',
    tipo: '',
    imagen: '',
    estado: ''
  };

  // Constructor IGUAL que en alumnos
  constructor(
    private location: Location,
    public inmobiliariaService: InmobiliariaService,
    private router: Router
  ) {}

  // ngOnInit() IGUAL que en alumnos
  ngOnInit() {
    this.tem = this.location.path().split('/');
    console.log("componente " + this.tem[3]);
    
    // LLAMADA al servicio - IGUAL que en alumnos
    this.inmobiliariaService.getPropiedad(parseInt(this.tem[3])).subscribe({
      next: (response: any) => {
        this.dataSource = response;
        console.log(this.dataSource);
        this.asignaCampos(this.dataSource);
      },
      error: (error) => console.log(error)
    });
  }

  // Método asignaCampos() - IGUAL estructura que en alumnos
  asignaCampos(dataSource: any) {
    // Verifica la estructura de la respuesta (para debug)
    console.log('Estructura de dataSource:', dataSource);
    
    // SI la respuesta es como en alumnos (objeto anidado)
    if (dataSource.propiedad) {
      this.regPropiedad.id_propiedad = dataSource.propiedad.id_propiedad;
      this.regPropiedad.titulo = dataSource.propiedad.titulo;
      this.regPropiedad.descripcion = dataSource.propiedad.descripcion;
      this.regPropiedad.precio = dataSource.propiedad.precio;
      this.regPropiedad.direccion = dataSource.propiedad.direccion;
      this.regPropiedad.ciudad = dataSource.propiedad.ciudad;
      this.regPropiedad.tipo = dataSource.propiedad.tipo;
      this.regPropiedad.imagen = dataSource.propiedad.imagen;
      this.regPropiedad.estado = dataSource.propiedad.estado;
    }
    // SI la respuesta es directamente el objeto
    else if (dataSource.id_propiedad) {
      this.regPropiedad = dataSource;
    }
    
    console.log('Propiedad cargada:', this.regPropiedad);
  }

  // Método modificar() - IGUAL que en alumnos
  modificar() {
    console.log('Modificando propiedad ID:', this.tem[3]);
    console.log('Datos a enviar:', this.regPropiedad);
    
    // LLAMADA al servicio - IGUAL que en alumnos
    this.inmobiliariaService.modificarPropiedad(
      parseInt(this.tem[3]), 
      this.regPropiedad
    ).subscribe({
      next: (response: any) => {
        console.log('Respuesta modificación:', response);
        if (response.exito) {
          this.router.navigate(['/inmobiliaria/propiedades']);
        } else {
          alert('Error: ' + response.mensaje);
        }
      },
      error: (error) => {
        console.error('Error en modificación:', error);
        alert('Error al modificar la propiedad');
      }
    });
  }
}