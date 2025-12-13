import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../navbar/navbar.component';
import { CitasAgendadas } from '../login-model';
import { InmobiliariaService } from '../inmobiliaria.service';

@Component({
  selector: 'app-citas-agendadas',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './citas-agendadas.component.html',
  styleUrl: './citas-agendadas.component.css',
})
export class CitasAgendadasComponent implements OnInit {
  citasAgendadas: CitasAgendadas[] = [];
  historialCitas: CitasAgendadas[] = [];
  constructor(public inmobiliariaService: InmobiliariaService) {}

  ngOnInit(): void {
    this.cargarCitasPendiente();
    this.cargarHistorialCitas();
  }

  cargarCitasPendiente(): void {
    this.inmobiliariaService.citasAgendadas().subscribe({
      next: (resp) => {
        this.citasAgendadas = resp
          .filter((c) => c.estado === 'pendiente')
          .map((c) => ({
            ...c,
            fecha: c.fecha === 'None' ? null : c.fecha,
          }));
      },
      error: (err) => console.error('Error al cargar citas', err),
    });
  }

  cargarHistorialCitas(): void {
    this.inmobiliariaService.citasAgendadas().subscribe({
      next: (resp) => {
        this.historialCitas = resp
          .filter((c) => c.estado !== 'pendiente')
          .map((c) => ({
            ...c,
            fecha: c.fecha === 'None' ? null : c.fecha,
          }));
      },
      error: (err) => console.error('Error al cargar citas', err),
    });
  }
}
