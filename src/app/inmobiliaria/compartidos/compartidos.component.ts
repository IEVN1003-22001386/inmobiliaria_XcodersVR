import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Router, RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { InmobiliariaService } from '../inmobiliaria.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-compartidos',
  imports: [CommonModule, RouterLink, NavbarComponent, FormsModule],
  templateUrl: './compartidos.component.html',
  styleUrl: './compartidos.component.css'
})
export class CompartidosComponent {

}
