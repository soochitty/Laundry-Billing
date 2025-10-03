import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PreLoginRoutingModule } from './pre-login-routing-module';
import { RateList } from './rate-list/rate-list';
import { Offers } from './offers/offers';
import { Login } from './login/login';
import { PreLogin } from './pre-login';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PreLogin,
    RateList,
    Offers,
    Login,
    PreLogin
  ],
  imports: [
    CommonModule,
    PreLoginRoutingModule,
    ReactiveFormsModule
  ]
})
export class PreLoginModule { }
