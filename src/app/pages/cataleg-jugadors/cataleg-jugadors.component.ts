import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FiltreJugadorsComponent } from '../../components/filtre-jugadors/filtre-jugadors.component';
import { LlistaJugadorsComponent } from '../../components/llista-jugadors/llista-jugadors.component';
import { Jugador } from '../../models/jugador.model';
import { JugadorService } from '../../services/jugador.service';

@Component({
  selector: 'app-cataleg-jugadors',
  standalone: true,
  imports: [FiltreJugadorsComponent, LlistaJugadorsComponent],
  template: `
    <app-filtre-jugadors (filtreCanviat)="onFiltreCanviat($event)"></app-filtre-jugadors>

    <section class="resultats">
      <h2>
        Jugadors
        <span class="comptador" aria-live="polite">
          {{ jugadorsFiltrats.length }} de {{ jugadorService.jugadors().length }}
        </span>
      </h2>

      @switch (jugadorService.estat().fase) {
        @case ('carregant') {
          <p>Carregant jugadors des de l'API...</p>
        }
        @case ('error') {
          <p>{{ jugadorService.error() }}</p>
          <button type="button" (click)="jugadorService.reintentar()">Reintentar</button>
        }
        @default {
          <app-llista-jugadors
            [jugadors]="jugadorsFiltrats"
            (seleccionar)="seleccionarJugador($event)">
          </app-llista-jugadors>
        }
      }
    </section>
  `,
})
export class CatalegJugadorsComponent implements OnInit {
  readonly jugadorService = inject(JugadorService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  termeCerca = '';
  posicioSeleccionada = '';

  ngOnInit(): void {
    this.jugadorService.carregarJugadors();
    this.route.queryParamMap.subscribe((params) => {
      this.termeCerca = params.get('cerca') ?? '';
      this.posicioSeleccionada = params.get('posicio') ?? '';
    });
  }

  get jugadorsFiltrats(): Jugador[] {
    const terme = this.termeCerca.trim().toLowerCase();
    return this.jugadorService.jugadors().filter((j) => {
      const coincideixNom = !terme || j.nom.toLowerCase().includes(terme);
      const coincideixPosicio =
        !this.posicioSeleccionada || j.posicio === this.posicioSeleccionada;
      return coincideixNom && coincideixPosicio;
    });
  }

  onFiltreCanviat(filtre: { cerca: string; posicio: string }): void {
    this.termeCerca = filtre.cerca;
    this.posicioSeleccionada = filtre.posicio;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        cerca: this.termeCerca || null,
        posicio: this.posicioSeleccionada || null,
      },
      queryParamsHandling: 'merge',
    });
  }

  seleccionarJugador(jugador: Jugador): void {
    this.router.navigate(['/jugadors', jugador.id], {
      queryParams: { tab: 'detall' },
    });
  }
}