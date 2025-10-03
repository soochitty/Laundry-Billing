import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostLoginRoutingModule } from './post-login-routing-module';
import { PostLogin } from './post-login';
import { Home } from './home/home';
import { CreatOrder } from './creat-order/creat-order';
import { Header } from './component/header/header';
import { AddCustomer } from './add-customer/add-customer';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CustomerOrderDetails } from './customer-order-details/customer-order-details';
import { AddGarments } from './add-garments/add-garments';
import { ModalPopup } from './component/modal-popup/modal-popup';


@NgModule({
  declarations: [
    PostLogin,
    Home,
    CreatOrder,
    Header,
    AddCustomer,
    CustomerOrderDetails,
    AddGarments,
    ModalPopup
  ],
  imports: [
    CommonModule,
    PostLoginRoutingModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class PostLoginModule { }
