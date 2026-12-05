import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminNova } from './admin-nova.component';

describe('AdminNova', () => {
  let component: AdminNova;
  let fixture: ComponentFixture<AdminNova>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminNova],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminNova);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
