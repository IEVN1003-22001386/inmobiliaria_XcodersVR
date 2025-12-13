import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-dashboard-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.css']
})
export default class DashboardAdminComponent implements OnInit {
  // Estadísticas (simuladas, como en tu vista)
  estadisticas = {
    propiedadesActivas: 0,
    toursVR: 0,
    clientes: 0,
    citasHoy: 0
  };

   dataSource: any = []; 

  // Propiedades recientes (simuladas)
  propiedadesRecientes = [
    {
      id: 1,
      titulo: 'Casa Moderna en León',
      tipo: 'venta',
      precio: 1850000,
      imagen: 'casa1.jpg',
      fecha: '2025-01-15'
    },
    {
      id: 2,
      titulo: 'Departamento Centro',
      tipo: 'renta',
      precio: 950000,
      imagen: 'dep1.jpg',
      fecha: '2025-01-14'
    }
  ];

  // Citas recientes (simuladas)
  citasRecientes = [
    {
      id: 1,
      cliente: 'Juan Pérez',
      propiedad: 'Casa Moderna',
      fecha: '2025-01-15',
      hora: '10:00 AM',
      tipo: 'virtual'
    },
    {
      id: 2,
      cliente: 'María García',
      propiedad: 'Departamento Centro',
      fecha: '2025-01-15',
      hora: '02:00 PM',
      tipo: 'presencial'
    }
  ];

  constructor(public inmobiliariaService: InmobiliariaService) {}

  ngOnInit(): void {
    this.cargarEstadisticas();
    this.cargarPropiedadesRecientes();
    this.cargarCitasRecientes();
    // this.getPropiedades();
  }

  // Métodos para cargar datos (simulados por ahora)
  cargarEstadisticas(): void {
    // Aquí iría la llamada al servicio
    // this.inmobiliariaService.getEstadisticasAdmin().subscribe({
    //   next: (response) => { this.estadisticas = response; }
    // });
    
    // Datos simulados (como en tu vista)
    this.estadisticas = {
      propiedadesActivas: 2,
      toursVR: 18,
      clientes: 10,
      citasHoy: 5
    };
  }

  cargarPropiedadesRecientes(): void {
    // this.inmobiliariaService.getPropiedadesRecientes().subscribe({
    //   next: (response) => { this.propiedadesRecientes = response; }
    // });
  }

  cargarCitasRecientes(): void {
    // this.inmobiliariaService.getCitasRecientes().subscribe({
    //   next: (response) => { this.citasRecientes = response; }
    // });
  }

  // Formatear precio
  formatPrice(price: number): string {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 0
    }).format(price);
  }

  // Obtener clase para tipo de cita
  getTipoCitaClass(tipo: string): string {
    switch(tipo.toLowerCase()) {
      case 'virtual': return 'bg-blue-100 text-blue-800';
      case 'presencial': return 'bg-green-100 text-green-800';
      case 'vr': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }


  getPropiedades():void{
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
}