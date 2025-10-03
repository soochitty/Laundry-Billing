import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreLogin } from './pre-login/pre-login';

describe('PreLogin', () => {
  let component: PreLogin;
  let fixture: ComponentFixture<PreLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PreLogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreLogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
