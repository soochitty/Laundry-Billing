import { Component, OnInit } from '@angular/core';
import { Customer } from '../../services/customer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home{

  constructor(
    private customerService:Customer,
    private route: Router
  )
  {

  }
userName = 'Ashwani';
  pendingRequests = 94;

  result:any
  searchTerm:any
  onSearchChange() {
    if (this.searchTerm.length >= 2) { // start searching after 2 chars
      this.customerService.searchCustomers(this.searchTerm).subscribe(data => {
        this.result = data;
      });
    } else {
      this.result = [];
    }
  }

  redirectToCustDetail(customer:any)
  {
    this.route.navigate(['/post/customer-order-detail',{cust:customer}],)
  }
}
