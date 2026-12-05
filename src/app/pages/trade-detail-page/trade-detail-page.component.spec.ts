import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TradeDetailPage } from './trade-detail-page.component';

describe('TradeDetailPage', () => {
  let component: TradeDetailPage;
  let fixture: ComponentFixture<TradeDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradeDetailPage],
    }).compileComponents();

    fixture = TestBed.createComponent(TradeDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
