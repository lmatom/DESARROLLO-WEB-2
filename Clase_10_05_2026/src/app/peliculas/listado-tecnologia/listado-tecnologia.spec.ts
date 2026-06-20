import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoTecnologia } from './listado-tecnologia';

describe('ListadoTecnologia', () => {
  let component: ListadoTecnologia;
  let fixture: ComponentFixture<ListadoTecnologia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListadoTecnologia],
    }).compileComponents();

    fixture = TestBed.createComponent(ListadoTecnologia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
