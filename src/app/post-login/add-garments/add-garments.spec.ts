import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGarments } from './add-garments';

describe('AddGarments', () => {
  let component: AddGarments;
  let fixture: ComponentFixture<AddGarments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddGarments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddGarments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
