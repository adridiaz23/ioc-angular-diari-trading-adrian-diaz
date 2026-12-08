import { Component, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Trade } from '../../models/trade.model';
import { TradeFilters } from '../../models/trade-filters.model';
import { TradeListComponent } from '../../components/trade-list/trade-list.component';
import { TradeFiltersComponent } from '../../components/trade-filters/trade-filters.component';
import { TradeService } from '../../services/trade.service';

// Converteix els queryParams de la URL (?text=...&category=...) en filtres vàlids
function filtersFromParams(params: ParamMap): TradeFilters {
  const category = params.get('category');
  return {
    text: params.get('text') ?? '',
    category: category === 'Buy' || category === 'Sell' ? category : 'all',
  };
}

@Component({
  selector: 'app-trades-page',
  imports: [TradeListComponent, TradeFiltersComponent],
  templateUrl: './trades-page.component.html',
  styleUrl: './trades-page.component.scss',
})
export class TradesPageComponent {
  protected readonly tradeService = inject(TradeService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly trades = this.tradeService.trades;

  // valors inicials del formulari de filtres, llegits un sol cop de la URL
  protected readonly initialFilters = filtersFromParams(this.route.snapshot.queryParamMap);

  constructor() {
    // La URL és la font de veritat: cada cop que canvien els queryParams es torna a cercar
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const f = filtersFromParams(params);
      this.tradeService.search({
        text: f.text,
        category: f.category === 'all' ? '' : f.category,
      });
    });
  }

  // Navegació programàtica: guarda els filtres a la URL (null elimina el paràmetre)
  onFiltersChange(f: TradeFilters): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        text: f.text || null,
        category: f.category === 'all' ? null : f.category,
      },
      queryParamsHandling: 'merge',
    });
  }

  // Navegació programàtica: obre el detall de l'operació amb la pestanya per defecte
  onTradeSelected(t: Trade): void {
    this.router.navigate(['/trades', t.id], { queryParams: { tab: 'resum' } });
  }

  addSampleTrade(): void {
    this.tradeService
      .create({
        title: 'US30 Buy #12',
        description: 'Operación de prueba creada con POST.',
        category: 'Buy',
        date: '2026-11-23',
        resultPct: 1,
        maxRR: 1,
        session: 'London',
        featured: false,
      })
      .subscribe();
  }
}