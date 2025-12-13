import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';

@Component({
  selector: 'app-favorit',
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './favorit.component.html',
  styleUrl: './favorit.component.css'
})
export class FavoritComponent {

}
