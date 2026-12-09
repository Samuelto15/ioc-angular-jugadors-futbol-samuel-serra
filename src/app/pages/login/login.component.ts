import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section>
      <h2>Inici de sessió</h2>

      <form (ngSubmit)="entrar()">
        <div>
          <label for="nom">Usuari (mínim 3 lletres):</label>
          <input id="nom" name="nom" type="text" [(ngModel)]="nom" required />
        </div>

        <div>
          <label for="contrasenya">Contrasenya:</label>
          <input
            id="contrasenya"
            name="contrasenya"
            type="password"
            [(ngModel)]="contrasenya"
            required
          />
        </div>

        <button type="submit">Entrar</button>
      </form>

      @if (error()) {
        <p role="alert">{{ error() }}</p>
      }
    </section>
  `,
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  nom = '';
  contrasenya = '';
  readonly error = signal('');

  entrar(): void {
    this.error.set('');
    const ok = this.auth.inicia(this.nom, this.contrasenya);

    if (!ok) {
      this.error.set('Credencials incorrectes. Revisa l\'usuari i la contrasenya.');
      return;
    }

    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/gestio';
    this.router.navigateByUrl(returnUrl);
  }
}