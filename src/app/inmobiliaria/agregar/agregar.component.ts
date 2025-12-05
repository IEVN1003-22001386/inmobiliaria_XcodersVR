import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { Propiedad } from '../propiedades';

@Component({
  selector: 'app-agregar',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './agregar.component.html',
  styleUrls: ['./agregar.component.css']
})
export default class AgregarComponent implements OnInit {
  // VARIABLE formGroup - IGUAL que en alumnos
  formGroup!: FormGroup;
  
  // Objeto para enviar - Similar estructura
  regPropiedad: Propiedad = {
    id_propiedad: 0,
    titulo: '',
    descripcion: '',
    precio: 0,
    direccion: '',
    ciudad: '',
    tipo: '',
    imagen: '',
    estado: 'disponible'  // Valor por defecto
  };

  // Constructor IGUAL que en alumnos
  constructor(
    private fb: FormBuilder,
    public inmobiliariaService: InmobiliariaService,
    private router: Router
  ) {}

  // ngOnInit() IGUAL que en alumnos
  ngOnInit(): void {
    this.formGroup = this.initForm();
  }

  // Método initForm() - IGUAL estructura
  initForm(): FormGroup {
    return this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: [''],
      precio: ['', [Validators.required, Validators.min(0)]],
      direccion: [''],
      ciudad: ['', [Validators.required]],
      tipo: ['casa', [Validators.required]],
      imagen: [''],
      estado: ['disponible']
    });
  }

  // Método agregar() - IGUAL que en alumnos
  agregar(): void {
    console.log('Agregando propiedad:', this.regPropiedad);
    
    this.inmobiliariaService.agregarPropiedad(this.regPropiedad).subscribe({
      next: (response: any) => {
        console.log('Respuesta agregar:', response);
        if (response.exito) {
          // Resetear formulario
          this.regPropiedad = {
            id_propiedad: 0,
            titulo: '',
            descripcion: '',
            precio: 0,
            direccion: '',
            ciudad: '',
            tipo: '',
            imagen: '',
            estado: 'disponible'
          };
          
          // Redirigir a lista
          this.router.navigate(['/inmobiliaria/propiedades']);
        } else {
          alert('Error: ' + response.mensaje);
        }
      },
      error: (error) => {
        console.error('Error agregando propiedad:', error);
        alert('Error al agregar la propiedad');
      }
    });
  }

  // Método onSubmit() - IGUAL que en alumnos
  onSubmit(): void {
    if (this.formGroup.valid) {
      // Asignar valores del formulario al objeto
      const formValue = this.formGroup.value;
      
      this.regPropiedad = {
        id_propiedad: 0,  // El ID lo asignará la base de datos
        titulo: formValue.titulo,
        descripcion: formValue.descripcion || '',
        precio: parseFloat(formValue.precio) || 0,
        direccion: formValue.direccion || '',
        ciudad: formValue.ciudad,
        tipo: formValue.tipo,
        imagen: formValue.imagen || '',
        estado: formValue.estado || 'disponible'
      };
      
      this.agregar();
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      this.formGroup.markAllAsTouched();
      alert('Por favor complete todos los campos requeridos correctamente');
    }
  }

  // Método para resetear formulario (opcional)
  resetForm(): void {
    this.formGroup.reset({
      titulo: '',
      descripcion: '',
      precio: '',
      direccion: '',
      ciudad: '',
      tipo: 'casa',
      imagen: '',
      estado: 'disponible'
    });
    this.regPropiedad = {
      id_propiedad: 0,
      titulo: '',
      descripcion: '',
      precio: 0,
      direccion: '',
      ciudad: '',
      tipo: '',
      imagen: '',
      estado: 'disponible'
    };
  }
}