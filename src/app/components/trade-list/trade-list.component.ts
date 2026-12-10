import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Trade } from '../../models/trade.model';
import { TradeCardComponent } from '../trade-card/trade-card.component';

@Component({
  selector: 'app-trade-list',
  imports: [ScrollingModule, TradeCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './trade-list.component.html',
  styleUrl: './trade-list.component.scss',
})
export class TradeListComponent {
  @Input({ required: true }) trades: Trade[] = [];
  @Input() selectedId: number | null = null;
  @Output() tradeSelected = new EventEmitter<Trade>();

  // alçada fixa (px) de cada targeta: necessària per al virtual scroll
  protected readonly itemSize = 220;

  protected trackById(_index: number, trade: Trade): number {
    return trade.id;
  }
}