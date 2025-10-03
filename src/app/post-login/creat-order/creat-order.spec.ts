import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatOrder } from './creat-order';

describe('CreatOrder', () => {
  let component: CreatOrder;
  let fixture: ComponentFixture<CreatOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CreatOrder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreatOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
