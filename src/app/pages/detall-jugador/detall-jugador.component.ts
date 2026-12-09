import { Component, computed, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { JugadorService } from '../../services/jugador.service';

@Component({
  selector: 'app-detall-jugador',
  standalone: true,
  imports: [DatePipe],
  template: `
    <section>
      <button type="button" (click)="tornarAlCataleg()">Tornar al catàleg</button>

      @if (jugador(); as j) {
        <h2>{{ j.nom }} (#{{ j.dorsal }})</h2>

        <div>
          <button type="button" (click)="canviarPestanya('detall')">Detall</button>
          <button type="button" (click)="canviarPestanya('estadistiques')">Estadístiques</button>
        </div>

        @if (pestanya() === 'estadistiques') {
          <p><strong>Jugador:</strong> {{ j.nom }} — <strong>Dorsal:</strong> #{{ j.dorsal }}</p>
        } @else {
          <p><strong>Posició:</strong> {{ j.posicio }}</p>
          <p><strong>Data de debut:</strong> {{ j.dataDebut | date:'dd/MM/yyyy' }}</p>
          <p><strong>Descripció:</strong> {{ j.descripcio }}</p>
        }
      } @else {
        <p>No s'ha trobat el jugador amb ID: {{ jugadorId() }}</p>
      }
    </section>
  `,
})
export class DetallJugadorComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly jugadorService = inject(JugadorService);

  readonly jugadorId = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? '')),
    { initialValue: '' }
  );

  readonly pestanya = toSignal(
    this.route.queryParamMap.pipe(map((p) => p.get('tab') ?? 'detall')),
    { initialValue: 'detall' }
  );

  readonly jugador = computed(() =>
    this.jugadorService.jugadors().find((j) => String(j.id) === this.jugadorId())
  );

  ngOnInit(): void {
    if (this.jugadorService.jugadors().length === 0) {
      this.jugadorService.carregarJugadors();
    }
  }

  canviarPestanya(tab: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  tornarAlCataleg(): void {
    this.router.navigate(['/jugadors']);
  }
}