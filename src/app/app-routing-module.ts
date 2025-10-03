import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: "",
    children: [
      {
        path: "",
        redirectTo: "pre",
        pathMatch: "full",
      },
      {
        path: "pre",
        loadChildren: () =>
          import("./pre-login/pre-login-module").then((m) => m.PreLoginModule),
      },

      {
        path: "post",
        loadChildren: () =>
          import("./post-login/post-login-module").then((m) => m.PostLoginModule),
      },
     
      
    ],
  },
];
@NgModule({
 imports: [
    RouterModule.forRoot(routes, { scrollPositionRestoration: "enabled" , onSameUrlNavigation: 'reload'}),
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
