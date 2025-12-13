import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-noticias',
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './noticias.component.html',
  styleUrl: './noticias.component.css'
})
export default class NoticiasComponent {

}
