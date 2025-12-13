import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { NavbarComponent } from '../../navbar/navbar.component';
@Component({
  selector: 'app-dashboard-usuario',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './dashboard-usuario.component.html',
  styleUrls: ['./dashboard-usuario.component.css']
})
export default class DashboardUsuarioComponent implements OnInit {
  // Estadísticas (simuladas, como en tu vista)
  estadisticas = {
    citasAgendadas: 0,
    recorridosHechos: 0,
    usosTecnologia: 0,
    favoritos: 0
  };

  // Próximas citas (simuladas)
  proximasCitas = [
    {
      id: 1,
      propiedad: 'Casa Moderna en León',
      fecha: '2025-01-16',
      hora: '10:00 AM',
      tipo: 'virtual',
      imagen: 'casa1.jpg'
    },
    {
      id: 2,
      propiedad: 'Departamento Centro',
      fecha: '2025-01-18',
      hora: '03:00 PM',
      tipo: 'vr',
      imagen: 'dep1.jpg'
    }
  ];

  // Propiedades favoritas (simuladas)
  propiedadesFavoritas = [
    {
      id: 1,
      titulo: 'Casa Campestre con Piscina',
      precio: 4200000,
      ciudad: 'León',
      imagen: 'casa1.jpg',
      tipo: 'casa'
    },
    {
      id: 2,
      titulo: 'Departamento de Lujo',
      precio: 2500000,
      ciudad: 'León',
      imagen: 'dep2.jpg',
      tipo: 'departamento'
    }
  ];

  constructor(public inmobiliariaService: InmobiliariaService) {}

  ngOnInit(): void {
    this.cargarEstadisticas();
    this.cargarProximasCitas();
    this.cargarFavoritos();
  }

  // Métodos para cargar datos (simulados por ahora)
  cargarEstadisticas(): void {
    // Datos simulados (como en tu vista)
    this.estadisticas = {
      citasAgendadas: 12,
      recorridosHechos: 24,
      usosTecnologia: 34,
      favoritos: 18
    };
  }

  cargarProximasCitas(): void {
    // Simulación de datos
    // En realidad: this.inmobiliariaService.getProximasCitas().subscribe(...)
  }

  cargarFavoritos(): void {
    // Simulación de datos
    // En realidad: this.inmobiliariaService.getFavoritos().subscribe(...)
  }

  // Formatear precio
  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  }

  // Formatear fecha
  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-MX', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  // Obtener clase para tipo de cita
  getTipoCitaClass(tipo: string): string {
    switch(tipo.toLowerCase()) {
      case 'virtual': return 'text-blue-600';
      case 'vr': return 'text-purple-600';
      case 'presencial': return 'text-green-600';
      default: return 'text-gray-600';
    }
  }

  // Obtener icono para tipo de cita
  getTipoCitaIcon(tipo: string): string {
    switch(tipo.toLowerCase()) {
      case 'virtual': return 'fas fa-video';
      case 'vr': return 'fas fa-vr-cardboard';
      case 'presencial': return 'fas fa-building';
      default: return 'fas fa-calendar';
    }
  }

  // Cancelar cita
  cancelarCita(citaId: number): void {
    if (confirm('¿Está seguro de cancelar esta cita?')) {
      console.log('Cancelando cita:', citaId);
      // this.inmobiliariaService.cancelarCita(citaId).subscribe(...)
      alert('Cita cancelada exitosamente');
      this.cargarProximasCitas();
    }
  }

  // Eliminar de favoritos
  eliminarFavorito(propiedadId: number): void {
    console.log('Eliminando favorito:', propiedadId);
    // this.inmobiliariaService.eliminarFavorito(propiedadId).subscribe(...)
    this.propiedadesFavoritas = this.propiedadesFavoritas.filter(
      p => p.id !== propiedadId
    );
    this.estadisticas.favoritos--;
  }
}