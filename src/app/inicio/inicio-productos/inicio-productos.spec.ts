import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioProductos } from './inicio-productos';

describe('InicioProductos', () => {
  let component: InicioProductos;
  let fixture: ComponentFixture<InicioProductos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InicioProductos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InicioProductos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
