import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InmobiliariaService } from '../inmobiliaria.service';
import { PropiedadesFilterPipe } from '../propiedades-filter.pipe';
import { Propiedad } from '../propiedades';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-propiedades',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule, PropiedadesFilterPipe, NavbarComponent],
  templateUrl: './propiedades.component.html',
  styleUrls: ['./propiedades.component.css']
})
export default class PropiedadesComponent implements OnInit {
  // VARIABLES IGUALES que en alumnos.component.ts
  imageWidth: number = 50;
  imageMargin: number = 2;
  muestraImg: boolean = true;
  listFilter: string = '';
  alumnoTitle!: string;  // Puedes cambiar el nombre si quieres
  
  dataSource: any = [];  // ← IMPORTANTE: IGUAL que en alumnos

  // Datos de ejemplo (opcional, como en alumnos)
  propiedadesEjemplo: Propiedad[] = [
    {
      id_propiedad: 123,
      titulo: 'Casa en Bosques',
      descripcion: 'Amplia casa con jardín',
      precio: 2500000,
      direccion: 'Bosques del Norte 123',
      ciudad: 'León',
      tipo: 'casa',
      imagen: 'casa1.jpg',
      estado: 'disponible'
    },
    {
      id_propiedad: 456,
      titulo: 'Departamento Centro',
      descripcion: 'Departamento amueblado',
      precio: 1200000,
      direccion: 'Av Principal 456',
      ciudad: 'León',
      tipo: 'departamento',
      imagen: 'dep1.jpg',
      estado: 'disponible'
    }
  ];

  constructor(public inmobiliariaService: InmobiliariaService) {}

  // CORREGIDO: propiedades.component.ts (solo la parte del ngOnInit)
  ngOnInit(): void {
    // LLAMADA AL SERVICIO CORREGIDA
    this.inmobiliariaService.getPropiedades().subscribe({
      next: (response: any) => {
        console.log('Respuesta:', response);
        // CORRECCIÓN: Asegurar que dataSource tenga la propiedad 'propiedades'
        if (response && response.exito) {
          this.dataSource = { propiedades: response.propiedades };
        } else {
          this.dataSource = { propiedades: [] };
        }
      },
      error: (error) => console.log('Error:', error)
    });
  }

  // Método para alternar imagen (opcional, igual que en alumnos)
  toggleImage(): void {
    this.muestraImg = !this.muestraImg;
  }
  // Agrega este método después del constructor:
  getEstadoClass(estado: string): string {
    switch(estado.toLowerCase()) {
      case 'disponible':
        return 'estado-disponible';
      case 'vendida':
        return 'estado-vendida';
      case 'rentada':
        return 'estado-rentada';
      default:
        return 'estado-disponible';
    }
  }
}