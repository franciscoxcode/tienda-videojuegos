import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Descargados } from './descargados';

describe('Descargados', () => {
  let component: Descargados;
  let fixture: ComponentFixture<Descargados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Descargados]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Descargados);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
