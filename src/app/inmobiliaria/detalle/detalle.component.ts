import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { Propiedad } from '../propiedades';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent, RouterModule],
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.css']
})
export default class DetalleComponent implements OnInit {
  // VARIABLES (igual que en editar/eliminar)
  dataSource: any = [];
  tem: any;
  
  // Objeto con la interface
  propiedad: Propiedad = {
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

  // Datos simulados para mostrar características
  caracteristicas = {
    habitaciones: 3,
    banos: 2,
    metrosCuadrados: 180,
    antiguedad: '5 años',
    pisos: 2
  };

  constructor(
    private location: Location,
    public inmobiliariaService: InmobiliariaService,
    private router: Router
  ) {}

  ngOnInit() {
    this.tem = this.location.path().split('/');
    console.log("Componente detalle, ID:", this.tem[3]);
    
    // Cargar propiedad desde API
    this.cargarPropiedad();
  }

  cargarPropiedad(): void {
    const propiedadId = parseInt(this.tem[3]);
    
    this.inmobiliariaService.getPropiedad(propiedadId).subscribe({
      next: (response: any) => {
        console.log('Respuesta API detalle:', response);
        
        if (response.exito) {
          this.dataSource = response;
          
          // Asignar datos según estructura de respuesta
          if (response.propiedad) {
            this.propiedad = response.propiedad;
          } else if (response.id_propiedad) {
            this.propiedad = response;
          }
          
          console.log('Propiedad cargada:', this.propiedad);
        } else {
          console.warn('Propiedad no encontrada, usando datos de ejemplo');
          this.usarDatosEjemplo();
        }
      },
      error: (error) => {
        console.error('Error cargando propiedad:', error);
        this.usarDatosEjemplo();
      }
    });
  }

  // Método para usar datos de ejemplo si la API falla
  usarDatosEjemplo(): void {
    this.propiedad = {
      id_propiedad: parseInt(this.tem[3]) || 123,
      titulo: 'Casa Campestre con Piscina',
      descripcion: 'Hermosa casa campestre con amplio jardín, piscina y vista panorámica. Perfecta para familia.',
      precio: 4200000,
      direccion: 'Bosques del Norte',
      ciudad: 'León',
      tipo: 'casa',
      imagen: 'https://via.placeholder.com/600x400/d3d3d3/000000?text=Casa+Campestre',
      estado: 'disponible'
    };
  }

  // Formatear precio
  formatPrice(price: number): string {
    if (!price) return '$0';
    
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  }

  // Clase para estado
  getEstadoClass(estado: string): string {
    switch(estado?.toLowerCase()) {
      case 'disponible': return 'bg-green-100 text-green-800';
      case 'vendida': return 'bg-red-100 text-red-800';
      case 'rentada': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  // Agregar a favoritos (simulado)
  agregarFavoritos(): void {
    console.log('Agregando a favoritos:', this.propiedad.id_propiedad);
    alert('Propiedad agregada a favoritos');
  }

  // Compartir propiedad (simulado)
  compartirPropiedad(): void {
    console.log('Compartiendo propiedad:', this.propiedad.id_propiedad);
    alert('Enlace copiado al portapapeles');
  }
}