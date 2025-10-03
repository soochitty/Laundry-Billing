import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerOrderDetails } from './customer-order-details';

describe('CustomerOrderDetails', () => {
  let component: CustomerOrderDetails;
  let fixture: ComponentFixture<CustomerOrderDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerOrderDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomerOrderDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
