# Diari de trading US30

Aplicació Angular de l'EAC2 (DA2_OA01, Unitat 2). Mostra un diari d'operacions de trading sobre US30 amb llistat, filtres, selecció i panell de detall.

## Versions utilitzades
- Node.js 24.19.0
- npm 11.17.0
- Angular CLI 22.2.1
- Git 2.53.0

## Comandes
```bash
npm install
ng serve      # http://localhost:4200
ng test
ng build
```

## Branca
Treball a la branca `ra2-components`.

## Components creats
- `App`: component principal; guarda les dades, la selecció i aplica el filtratge.
- `TradeFiltersComponent`: formulari de filtres amb `ngModel`, `required`, `minlength` i restabliment.
- `TradeListComponent`: recorre el llistat amb `@for` i `track`.
- `TradeCardComponent`: resum d'una operació amb pipe `date`.
- `TradeBadgeComponent`: etiqueta Buy/Sell amb color.
- `TradeDetailComponent`: panell de detall de l'operació seleccionada.

## Model i dades
- Model: `src/app/models/trade.model.ts`
- Dades mock (11 operacions): `src/app/data/trades.mock.ts`

## Accessibilitat i responsive
Enllaç de salt al contingut, focus visible, etiquetes associades als camps, `role="status"` al comptador i `role="alert"` a l'error. El disseny passa a una columna per sota de 800 px.

## EAC3: servicios externos y formularios avanzados (RA3)

- **Rama:** `ra3-serveis`
- **Versiones:** Node.js 24.x, npm 11.x, Angular 22.x, TypeScript 6.0.x, json-server 0.17.4
- **Instalar dependencias:** `npm install`
- **Arrancar la API:** `npm run api` (usa `api/db.json`, puerto 3001; URL base `http://localhost:3001`)
- **Arrancar Angular:** `ng serve` (en otro terminal) y abrir `http://localhost:4200`
- **Tests y build:** `npm test`, `npm run build`

### Servicios, modelos y formularios
- Servicios: `TradeService`, `SearchHistoryService` (ver `docs/serveis.md`)
- Modelos y adaptador: `TradeApi`, `Trade`, `adaptTrade` (ver `docs/models.md`)
- Formulario de búsqueda con validaciones e historial (ver `docs/formularis.md`)

## EAC4: navegació, arquitectura i optimització (RA4)

- **Branca:** `ra4-navegacio` (parteix de `ra3-serveis`)
- **Versions:** Node.js 24.x, npm 11.x, Angular 22.x, Angular CDK 22.x, TypeScript 6.0.x
- **Instal·lar dependències:** `npm install`
- **Arrencar l'API:** `npm run api` (port 3001)
- **Arrencar Angular:** `ng serve` i obrir `http://localhost:4200`
- **Build de producció:** `ng build`

### Mapa de rutes

| Ruta | Component o secció | Protecció | Funcionalitat |
|---|---|---|---|
| `/` | Redirecció a `/trades` | — | Ruta inicial |
| `/trades` | `TradesPageComponent` | — | Catàleg amb filtres guardats a la URL (`?text=&category=`) |
| `/trades/:id` | `TradeDetailPage` | — | Detall amb pestanyes (`?tab=resum`, `resultat`, `sessio`) |
| `/login` | `Login` | — | Accés simulat; llegeix `returnUrl` |
| `/admin/nova` | `AdminNova` | `authGuard` | Zona protegida |
| `/estadistiques` | `estadistiques.routes.ts` (lazy, `loadChildren`) | — | Estadístiques de l'app |
| `**` | Redirecció a `/trades` | — | Ruta comodí |

### Ruta protegida i credencials simulades

- Ruta protegida: `/admin/nova`
- Usuari: `adrian` · Contrasenya: `trading2026`
- Si no hi ha sessió, `authGuard` redirigeix a `/login?returnUrl=/admin/nova` i, després d'iniciar sessió, l'app torna a la ruta sol·licitada.

### Mapa de carpetes (`src/app`)

```text
src/app
├── adapters/        adaptadors API -> model (trade.adapter.ts)
├── components/      components reutilitzables i "tontos": trade-badge, trade-card, trade-detail, trade-filters, trade-list
├── core/            configuració global (api.config.ts)
├── data/            dades mock
├── features/
│   └── estadistiques/   secció lazy: estadistiques.routes.ts, estadistiques-home, session-summary
├── guards/          guards funcionals (auth.guard.ts)
├── layout/          breadcrumbs (fil d'Ariadna)
├── models/          interfícies (Trade, TradeApi, TradeFilters)
├── pages/           pantalles que mostra el router: trades-page, trade-detail-page, login, admin-nova
├── services/        TradeService, SearchHistoryService, AuthService
└── validators/      validadors de formulari
```

### Decisions d'arquitectura

- **`pages/` vs `components/`:** les pàgines són les que enllaça el router; els components només reben dades (`@Input`) i emeten esdeveniments (`@Output`).
- **La URL com a font de veritat:** els filtres (`queryParams`) i la pestanya del detall (`?tab=`) es llegeixen de la URL, de manera que es conserven en recarregar i es poden compartir.
- **Guard funcional (`CanActivateFn`)** que retorna un `UrlTree` cap a `/login`, en lloc de navegar manualment.
- **Estat d'autenticació amb `signal`** a `AuthService` (`user` i `isLoggedIn`).
- **Lazy loading de `/estadistiques`:** és una secció independent que no cal a l'inici, així que queda fora del paquet inicial.
- **Preloading amb `PreloadAllModules`** (`app.config.ts`): un cop carregada l'app, es descarreguen en segon pla les seccions lazy.

### Optimitzacions de rendiment

- **`ChangeDetectionStrategy.OnPush`** declarat explícitament a `TradeListComponent`, `TradeCardComponent`, `EstadistiquesHome` i `SessionSummary`. A Angular 22 ja és l'estratègia per defecte, però la declaració fa visible la decisió. Els components són compatibles: l'estat està en signals i les entrades (`trades`, `trade`) canvien per referència.
- **Angular CDK (`cdk-virtual-scroll-viewport`)** a `TradeListComponent`: només es renderitzen les targetes visibles, no totes les operacions. Cada targeta té alçada fixa (190 px).
- **`@defer (on viewport)`** a `/estadistiques`: la taula «Resum per sessió» (`SessionSummary`) es descarrega com un chunk apart només quan arriba a la pantalla. Té sentit diferir-la perquè és contingut secundari, a sota del resum general.

### Build de producció (`ng build`)

| Concepte | Valor |
|---|---|
| Mida inicial (Initial total) | 398.18 kB (transferència estimada: 103.37 kB) |
| Chunk lazy `estadistiques-home-component` | 2.15 kB |
| Chunk lazy `session-summary-component` (`@defer`) | 1.56 kB |
| Chunk lazy `estadistiques-routes` | 129 bytes |