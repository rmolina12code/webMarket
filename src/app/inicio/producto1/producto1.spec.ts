import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Producto1 } from './producto1';

describe('Producto1', () => {
  let component: Producto1;
  let fixture: ComponentFixture<Producto1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Producto1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Producto1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
