import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import {  provideHttpClient } from '@angular/common/http';
import { Login } from './pre-login/login/login';
import { Offers } from './pre-login/offers/offers';
import { PreLoginModule } from './pre-login/pre-login-module';
import { PreLogin } from './pre-login/pre-login';
import { PostLogin } from './post-login/post-login';
import { PostLoginModule } from './post-login/post-login-module';

@NgModule({
  declarations: [
    App,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    PostLoginModule
  ],
  providers: [provideHttpClient(),
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
