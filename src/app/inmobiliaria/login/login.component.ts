import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { InmobiliariaService } from '../inmobiliaria.service';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export default class LoginComponent implements OnInit{
  [x: string]: any;
  nombre: string = '';
  contrasena: string = '';

  ngOnInit(): void {
    // this.formGroup = this.initForm();
    // this.iniciarSesion();
  }

  constructor(
    public inmobiliariaService: InmobiliariaService,
     private router: Router
  ){}
  
iniciarSesion() {
      console.log('Entra al login:', this.nombre);

    const datos = {
      nombre: this.nombre,
      contrasena: this.contrasena
    };

    this.inmobiliariaService.login(datos).subscribe(
      (res: any) => {
        console.log(res);

        if (res.exito) {
          // alert('Bienvenido ' + this.nombre);
          this.router.navigate(['inmobiliaria//dashboard-usuario']);
          localStorage.setItem("idUsuario", res.id)
          // aquí puedes guardar el id o navegar a otra página
        } else {
          alert(res.mensaje);
        }
      },
      (error) => {
        console.log(error);
        alert('Error en la comunicación con el servidor');
      }
    );
  }
}
