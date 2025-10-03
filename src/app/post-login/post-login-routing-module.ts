import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PostLogin } from './post-login';
import { Home } from './home/home';
import { CreatOrder } from './creat-order/creat-order';
import { AddCustomer } from './add-customer/add-customer';
import { CustomerOrderDetails } from './customer-order-details/customer-order-details';
import { AddGarments } from './add-garments/add-garments';

const routes: Routes = [
  {
    path: "",
    component: PostLogin,
    children: [
      {
        path: "",
        component: Home,
      },
      {
        path: "create-order",
        component: CreatOrder,
      },
      {
        path: "new-customer",
        component: AddCustomer,
      },
      {
        path: "customer-order-detail/:id",
        component: CustomerOrderDetails,
      },
      {
        path: "add-garments",
        component: AddGarments,
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PostLoginRoutingModule { }
