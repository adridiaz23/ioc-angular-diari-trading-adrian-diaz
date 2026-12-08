import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, map, of, startWith, switchMap } from 'rxjs';
import { Trade } from '../../models/trade.model';
import { TradeService } from '../../services/trade.service';
import { TradeBadgeComponent } from '../../components/trade-badge/trade-badge.component';

type TabId = 'resum' | 'resultat' | 'sessio';

const TABS: { id: TabId; label: string }[] = [
  { id: 'resum', label: 'Resum' },
  { id: 'resultat', label: 'Resultat' },
  { id: 'sessio', label: 'Sessió i data' },
];

interface DetailState {
  status: 'loading' | 'ok' | 'error';
  trade: Trade | null;
}

const LOADING: DetailState = { status: 'loading', trade: null };

function toTab(value: string | null): TabId {
  return TABS.find((t) => t.id === value)?.id ?? 'resum';
}

@Component({
  selector: 'app-trade-detail-page',
  imports: [RouterLink, DatePipe, TradeBadgeComponent],
  templateUrl: './trade-detail-page.component.html',
  styleUrl: './trade-detail-page.component.scss',
})
export class TradeDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly tradeService = inject(TradeService);

  protected readonly tabs = TABS;

  // Paràmetre de ruta :id -> es carrega l'operació corresponent de l'API
  protected readonly state = toSignal(
    this.route.paramMap.pipe(
      map((params) => Number(params.get('id'))),
      switchMap((id) =>
        this.tradeService.getById(id).pipe(
          map((trade): DetailState => ({ status: 'ok', trade })),
          catchError(() => of<DetailState>({ status: 'error', trade: null })),
          startWith(LOADING),
        ),
      ),
    ),
    { initialValue: LOADING },
  );

  // queryParam ?tab=... -> pestanya activa (si no és vàlid, 'resum')
  protected readonly activeTab = toSignal(
    this.route.queryParamMap.pipe(map((params) => toTab(params.get('tab')))),
    { initialValue: toTab(this.route.snapshot.queryParamMap.get('tab')) },
  );
}