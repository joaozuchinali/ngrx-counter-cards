import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rootof } from './rootof';

describe('Rootof', () => {
  let component: Rootof;
  let fixture: ComponentFixture<Rootof>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rootof]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rootof);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
