import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InmobiliariaService } from '../inmobiliaria.service';
import { Propiedad } from '../propiedades';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css']
})
export default class FavoritosComponent implements OnInit {
  // VARIABLES igual que en alumnos.component.ts
  listFilter: string = '';
  dataSource: any = [];

  // Datos de ejemplo (opcional, como en alumnos)
  favoritosEjemplo: Propiedad[] = [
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
      id_propiedad: 789,
      titulo: 'Departamento Lujo',
      descripcion: 'Vistas panorámicas',
      precio: 3500000,
      direccion: 'Av Reforma 789',
      ciudad: 'León',
      tipo: 'departamento',
      imagen: 'dep2.jpg',
      estado: 'disponible'
    }
  ];

  constructor(public inmobiliariaService: InmobiliariaService) {}

  ngOnInit(): void {
    // LLAMADA al servicio (igual que en alumnos)
    this.cargarFavoritos();
  }

  cargarFavoritos(): void {
    // Si tienes endpoint para favoritos en Flask
    // this.inmobiliariaService.getFavoritos().subscribe({
    //   next: (response: any) => {
    //     console.log('Respuesta favoritos:', response);
    //     this.dataSource = response;
    //   },
    //   error: (error) => console.log('Error:', error)
    // });
    
    // Por ahora, usamos datos de ejemplo (igual que en alumnos)
    this.dataSource = {
      favoritos: this.favoritosEjemplo,
      mensaje: 'Favoritos cargados',
      exito: true
    };
  }

  // Método para eliminar de favoritos (similar a eliminar propiedad)
  eliminarFavorito(id: number): void {
    console.log('Eliminando favorito ID:', id);
    
    // Si tienes endpoint en Flask:
    // this.inmobiliariaService.eliminarFavorito(id).subscribe({
    //   next: (response: any) => {
    //     if (response.exito) {
    //       // Recargar la lista
    //       this.cargarFavoritos();
    //       alert('Eliminado de favoritos');
    //     }
    //   },
    //   error: (error) => console.log('Error:', error)
    // });
    
    // Por ahora, simulamos
    this.dataSource.favoritos = this.dataSource.favoritos.filter(
      (fav: Propiedad) => fav.id_propiedad !== id
    );
    alert('Eliminado de favoritos (simulado)');
  }

  // Método para filtrar (simple, como en alumnos)
  filtrarFavoritos(): Propiedad[] {
    if (!this.listFilter || !this.dataSource.favoritos) {
      return this.dataSource.favoritos || [];
    }
    
    const filter = this.listFilter.toLowerCase();
    return this.dataSource.favoritos.filter((propiedad: Propiedad) =>
      propiedad.titulo.toLowerCase().includes(filter) ||
      propiedad.ciudad.toLowerCase().includes(filter)
    );
  }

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