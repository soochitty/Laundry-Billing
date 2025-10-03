import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Customer } from '../../services/customer';

@Component({
  selector: 'app-customer-order-details',
  standalone: false,
  templateUrl: './customer-order-details.html',
  styleUrl: './customer-order-details.css'
})
export class CustomerOrderDetails {

  orders:any =[]
  customer:any
  constructor(
    private route : ActivatedRoute,
    private customerService : Customer,
    private router: Router
  )
  {

    this.route.params.subscribe((params:any)=>{
 if (params?.id != undefined && params?.id != null) 
 {
 this.customerService.searchCustomers(params?.id).subscribe(data => {
        this.customer = data[0];
      });
 }
    })
  }

  // ngOnInit(): void {
  //   throw new Error('Method not implemented.');
  // }

redirectToCreateorder()
{
  sessionStorage.setItem('customer',JSON.stringify(this.customer))
  sessionStorage.removeItem('orders')
  this.router.navigate(['/create-order'])
}
}
