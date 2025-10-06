import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Populares } from './populares';

describe('Populares', () => {
  let component: Populares;
  let fixture: ComponentFixture<Populares>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Populares]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Populares);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
