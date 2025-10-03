import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PreLogin } from './pre-login';
import { RateList } from './rate-list/rate-list';
import { Offers } from './offers/offers';
import { Login } from './login/login';

const routes: Routes = [
  {
     path: "",
    component: PreLogin,
    children: [
      {
        path: "",
        component: Login,
      },

      {
        path: "rate-list",
        component: RateList,
      },

      {
        path: "offers",
        component: Offers,
      },

    
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PreLoginRoutingModule { }
