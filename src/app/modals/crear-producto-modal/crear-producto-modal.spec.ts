import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearProductoModal } from './crear-producto-modal';

describe('CrearProductoModal', () => {
  let component: CrearProductoModal;
  let fixture: ComponentFixture<CrearProductoModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearProductoModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CrearProductoModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
