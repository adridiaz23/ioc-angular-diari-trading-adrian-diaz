import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TradeService } from '../../../services/trade.service';
import { SessionSummary } from '../session-summary/session-summary.component';

@Component({
  imports: [SessionSummary],
  selector: 'app-estadistiques-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './estadistiques-home.component.scss',
  templateUrl: './estadistiques-home.component.html',
})
export class EstadistiquesHome {
  private readonly tradeService = inject(TradeService);

  protected readonly trades = this.tradeService.trades;

  protected readonly total = computed(() => this.trades().length);
  protected readonly wins = computed(() => this.trades().filter((t) => t.resultPct > 0).length);
  protected readonly winRate = computed(() =>
    this.total() === 0 ? 0 : Math.round((this.wins() / this.total()) * 100),
  );
  protected readonly totalResult = computed(() =>
    this.trades().reduce((sum, t) => sum + t.resultPct, 0),
  );

  constructor() {
    this.tradeService.loadAll();
  }
}