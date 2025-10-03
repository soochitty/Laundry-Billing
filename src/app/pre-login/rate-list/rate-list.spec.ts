import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RateList } from './rate-list';

describe('RateList', () => {
  let component: RateList;
  let fixture: ComponentFixture<RateList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RateList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RateList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
