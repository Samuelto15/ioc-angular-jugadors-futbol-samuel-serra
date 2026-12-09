# Catàleg de Jugadors de futbol

Aplicació web feta amb Angular per veure, filtrar i buscar jugadors de futbol connectada a una API local amb `json-server`.

## Entorn i branca
- **Angular CLI:** 22.2.2
- **Branca de treball:** `ra4-navegacio`
- **API local:** `http://localhost:4301/jugadors` (`npm run api`)

## Què hem fet en aquesta fase (RA4 - Navegació)
- **Rutes i menú:** hem configurat `app.routes.ts` amb el menú principal, ruta comodí (`**` cap a `jugadors`) i el *fil d'Ariadna* a `app.component`.
- **Paràmetres i `queryParams`:** des del catàleg es filtra a la URL (`?cerca=...&posicio=...`), s'obre el detall `/jugadors/:id` i es canvia de pestanya (`?tab=detall` o `?tab=estadistiques`).
- **Autenticació i *guard*:** hem creat `AuthService` (amb *signals* i `localStorage`) i `authGuard` per protegir `/gestio` i redirigir a `/login` amb `returnUrl`.
- **Lazy loading i preloading:** la secció d'estadístiques es carrega sota demanda amb `loadChildren` (`estadistiques.routes.ts`) i hem afegit `withPreloading(PreloadAllModules)` a `app.config.ts`.

## Mapa de carpetes (`src/app`)
- `pages/`: pantalles principals de cada ruta (`cataleg-jugadors`, `detall-jugador`, `gestio-jugadors`, `login`).
- `components/`: peces reutilitzables de la interfície (`filtre-jugadors`, `llista-jugadors`, `targeta-jugador`, `categoria-badge`).
- `services/`: serveis per carregar dades de l'API i gestionar la sessió (`jugador.service.ts`, `auth.service.ts`, `historial-cerques.service.ts`).
- `guards/`: comprovacions d'accés abans d'entrar a una ruta (`auth.guard.ts`).
- `estadistiques/`: apartat separat amb les seves rutes i component carregats amb *lazy loading*.
- `models/`: tipus i interfícies de les dades dels jugadors (`jugador.model.ts`).

## Comandes del projecte

```bash
npm install
npm run api
ng serve
npm test
npm run build
