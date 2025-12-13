import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-interaccion',
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './interaccion.component.html',
  styleUrl: './interaccion.component.css'
})
export class InteraccionComponent {

}
