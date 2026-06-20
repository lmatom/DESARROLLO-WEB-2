import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaContinente } from './pagina-continente';

describe('PaginaContinente', () => {
  let component: PaginaContinente;
  let fixture: ComponentFixture<PaginaContinente>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaContinente],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginaContinente);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
