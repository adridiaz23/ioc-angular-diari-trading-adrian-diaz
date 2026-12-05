import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EstadistiquesHome } from './estadistiques-home.component';

describe('EstadistiquesHome', () => {
  let component: EstadistiquesHome;
  let fixture: ComponentFixture<EstadistiquesHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EstadistiquesHome],
    }).compileComponents();

    fixture = TestBed.createComponent(EstadistiquesHome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
