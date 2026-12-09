import { Component, inject, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FiltreJugadorsComponent } from '../../components/filtre-jugadors/filtre-jugadors.component';
import { LlistaJugadorsComponent } from '../../components/llista-jugadors/llista-jugadors.component';
import { Jugador } from '../../models/jugador.model';
import { JugadorService } from '../../services/jugador.service';

@Component({
  selector: 'app-cataleg-jugadors',
  standalone: true,
  imports: [DatePipe, FiltreJugadorsComponent, LlistaJugadorsComponent],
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
          <div class="estat-carregant" role="status" aria-live="polite">
            <p>Carregant jugadors des de l'API...</p>
          </div>
        }
        @case ('error') {
          <div class="estat-error" role="alert">
            <p>{{ jugadorService.error() }}</p>
            <button type="button" (click)="jugadorService.reintentar()">
              Reintentar
            </button>
          </div>
        }
        @default {
          <app-llista-jugadors
            [jugadors]="jugadorsFiltrats"
            (seleccionar)="seleccionarJugador($event)">
          </app-llista-jugadors>
        }
      }
    </section>

    <aside class="detall" aria-live="polite">
      <h3>Detall del jugador</h3>
      @if (jugadorSeleccionat) {
        <div class="info-detall">
          <h4>{{ jugadorSeleccionat.nom }} (#{{ jugadorSeleccionat.dorsal }})</h4>
          <p><strong>Posició:</strong> {{ jugadorSeleccionat.posicio }}</p>
          <p><strong>Data de debut:</strong> {{ jugadorSeleccionat.dataDebut | date:'dd/MM/yyyy' }}</p>
          <p><strong>Descripció:</strong> {{ jugadorSeleccionat.descripcio }}</p>
        </div>
      } @else {
        <p>Seleccioneu un jugador per veure'n el detall.</p>
      }
    </aside>
  `,
})
export class CatalegJugadorsComponent implements OnInit {
  readonly jugadorService = inject(JugadorService);

  termeCerca = '';
  posicioSeleccionada = '';
  jugadorSeleccionat: Jugador | null = null;

  ngOnInit(): void {
    this.jugadorService.carregarJugadors();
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
  }

  seleccionarJugador(jugador: Jugador): void {
    this.jugadorSeleccionat = jugador;
  }
}