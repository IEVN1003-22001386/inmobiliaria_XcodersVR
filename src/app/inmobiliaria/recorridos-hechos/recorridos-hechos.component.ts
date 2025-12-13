import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-recorridos-hechos',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './recorridos-hechos.component.html',
  styleUrl: './recorridos-hechos.component.css'
})
export class RecorridosHechosComponent {

}
