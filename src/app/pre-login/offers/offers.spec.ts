import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Offers } from './offers';

describe('Offers', () => {
  let component: Offers;
  let fixture: ComponentFixture<Offers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Offers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Offers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
