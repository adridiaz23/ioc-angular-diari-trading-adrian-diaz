import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Trade } from '../../../models/trade.model';

interface SessionRow {
  session: string;
  count: number;
  total: number;
  average: number;
}

@Component({
  selector: 'app-session-summary',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './session-summary.component.html',
  styleUrl: './session-summary.component.scss',
})
export class SessionSummary {
  readonly trades = input.required<Trade[]>();

  // agrupa les operacions per sessió de mercat i calcula el resultat total i mitjà
  protected readonly rows = computed<SessionRow[]>(() => {
    const groups = new Map<string, Trade[]>();
    for (const trade of this.trades()) {
      groups.set(trade.session, [...(groups.get(trade.session) ?? []), trade]);
    }
    return [...groups.entries()].map(([session, list]) => {
      const total = list.reduce((sum, t) => sum + t.resultPct, 0);
      return { session, count: list.length, total, average: total / list.length };
    });
  });
}