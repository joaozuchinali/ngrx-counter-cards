import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Powerof } from './powerof';

describe('Powerof', () => {
  let component: Powerof;
  let fixture: ComponentFixture<Powerof>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Powerof]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Powerof);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
