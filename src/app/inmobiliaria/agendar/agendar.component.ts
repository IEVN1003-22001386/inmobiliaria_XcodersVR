import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { Propiedad } from '../propiedades';

@Component({
  selector: 'app-agendar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './agendar.component.html',
  styleUrls: ['./agendar.component.css']
})
export default class AgendarComponent implements OnInit {
  // VARIABLES (similar a otros componentes)
  tem: any;
  propiedadId: number = 0;
  
  // Datos de la propiedad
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
  
  // Datos del formulario
  citaData = {
    nombreCompleto: '',
    correoElectronico: '',
    telefono: '',
    fechaDemostracion: '',
    horaDemostracion: '',
    notasAdicionales: '',
    aceptoTerminos: false
  };
  
  // Horarios disponibles (simulados)
  horariosDisponibles = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  constructor(
    private location: Location,
    public inmobiliariaService: InmobiliariaService,
    private router: Router
  ) {}

  ngOnInit() {
    // Obtener ID de la propiedad desde la URL
    this.tem = this.location.path().split('/');
    this.propiedadId = parseInt(this.tem[3]) || 0;
    
    console.log("Agendar cita para propiedad ID:", this.propiedadId);
    
    if (this.propiedadId > 0) {
      this.cargarPropiedad();
    }
    
    // Establecer fecha mínima (hoy)
    this.setFechaMinima();
  }

  cargarPropiedad(): void {
    this.inmobiliariaService.getPropiedad(this.propiedadId).subscribe({
      next: (response: any) => {
        console.log('Propiedad cargada:', response);
        
        if (response.exito) {
          if (response.propiedad) {
            this.propiedad = response.propiedad;
          } else if (response.id_propiedad) {
            this.propiedad = response;
          }
        } else {
          this.usarDatosEjemplo();
        }
      },
      error: (error) => {
        console.error('Error cargando propiedad:', error);
        this.usarDatosEjemplo();
      }
    });
  }

  usarDatosEjemplo(): void {
    this.propiedad = {
      id_propiedad: this.propiedadId,
      titulo: 'Casa Campestre con Piscina',
      descripcion: 'Amplia casa campestre con jardín y piscina',
      precio: 4200000,
      direccion: 'Bosques del Norte',
      ciudad: 'León',
      tipo: 'casa',
      imagen: 'https://via.placeholder.com/600x400/d3d3d3/000000?text=Casa+Campestre',
      estado: 'disponible'
    };
  }

  setFechaMinima(): void {
    const hoy = new Date();
    const fechaFormateada = hoy.toISOString().split('T')[0];
    this.citaData.fechaDemostracion = fechaFormateada;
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

  // Validar formulario
  validarFormulario(): boolean {
    if (!this.citaData.nombreCompleto.trim()) {
      alert('Por favor ingrese su nombre completo');
      return false;
    }
    
    if (!this.citaData.correoElectronico.trim()) {
      alert('Por favor ingrese su correo electrónico');
      return false;
    }
    
    // Validación simple de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.citaData.correoElectronico)) {
      alert('Por favor ingrese un correo electrónico válido');
      return false;
    }
    
    if (!this.citaData.fechaDemostracion) {
      alert('Por favor seleccione una fecha');
      return false;
    }
    
    if (!this.citaData.horaDemostracion) {
      alert('Por favor seleccione una hora');
      return false;
    }
    
    if (!this.citaData.aceptoTerminos) {
      alert('Debe aceptar los términos y condiciones');
      return false;
    }
    
    return true;
  }

  // Enviar cita
  enviarCita(): void {
    if (!this.validarFormulario()) {
      return;
    }
    
    console.log('Enviando cita:', this.citaData);
    console.log('Para propiedad:', this.propiedad);
    
    // Aquí iría la llamada al servicio para guardar la cita
    // this.inmobiliariaService.agendarCita({
    //   propiedadId: this.propiedadId,
    //   ...this.citaData
    // }).subscribe({
    //   next: (response) => {
    //     if (response.exito) {
    //       alert('Cita agendada exitosamente');
    //       this.router.navigate(['/inmobiliaria/propiedades']);
    //     }
    //   },
    //   error: (error) => {
    //     console.error('Error agendando cita:', error);
    //     alert('Error al agendar la cita');
    //   }
    // });
    
    // Por ahora, simulamos el éxito
    alert('¡Cita agendada exitosamente!\n\n' +
          `Propiedad: ${this.propiedad.titulo}\n` +
          `Fecha: ${this.citaData.fechaDemostracion}\n` +
          `Hora: ${this.citaData.horaDemostracion}\n\n` +
          'Recibirá un correo de confirmación.');
    
    // Limpiar formulario
    this.citaData = {
      nombreCompleto: '',
      correoElectronico: '',
      telefono: '',
      fechaDemostracion: this.citaData.fechaDemostracion, // Mantener la fecha
      horaDemostracion: '',
      notasAdicionales: '',
      aceptoTerminos: false
    };
    
    // Redirigir después de 2 segundos
    setTimeout(() => {
      this.router.navigate(['/inmobiliaria/propiedades']);
    }, 2000);
  }

  // Cancelar
  cancelar(): void {
    if (confirm('¿Está seguro de cancelar? Se perderán los datos del formulario.')) {
      this.router.navigate(['/inmobiliaria/detalle', this.propiedadId]);
    }
  }
}