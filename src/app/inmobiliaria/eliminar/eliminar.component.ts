import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { Propiedad } from '../propiedades';

@Component({
  selector: 'app-eliminar',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './eliminar.component.html',
  styleUrls: ['./eliminar.component.css']
})
export default class EliminarComponent implements OnInit {
  dataSource: any = [];
  tem: any;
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

  constructor(
    private location: Location,
    public inmobiliariaService: InmobiliariaService,
    private router: Router
  ) {}

  ngOnInit() {
    this.tem = this.location.path().split('/');
    console.log("Componente " + this.tem[3]);
    
    this.inmobiliariaService.getPropiedad(parseInt(this.tem[3])).subscribe({
      next: (response: any) => {
        this.dataSource = response;
        console.log(this.dataSource);
        this.asignaCampos(this.dataSource);
      },
      error: (error) => console.log(error)
    });
  }

  asignaCampos(dataSource: any) {
    this.regPropiedad.id_propiedad = dataSource.propiedad.id_propiedad;
    this.regPropiedad.titulo = dataSource.propiedad.titulo;
    this.regPropiedad.descripcion = dataSource.propiedad.descripcion;
    this.regPropiedad.precio = dataSource.propiedad.precio;
    this.regPropiedad.direccion = dataSource.propiedad.direccion;
    this.regPropiedad.ciudad = dataSource.propiedad.ciudad;
    this.regPropiedad.tipo = dataSource.propiedad.tipo;
    this.regPropiedad.imagen = dataSource.propiedad.imagen;
    this.regPropiedad.estado = dataSource.propiedad.estado;
    console.log(dataSource.propiedad.id_propiedad);
  }

  eliminar() {
    console.log("Función eliminar: " + this.tem[3]);
    
    this.inmobiliariaService.eliminarPropiedad(parseInt(this.tem[3])).subscribe({
      next: () => console.log('Propiedad eliminada'),
      error: (e) => console.error(e),
      complete: () => console.info('Eliminación completada')
    });

    this.router.navigate(['/inmobiliaria/propiedades']);
  }
}