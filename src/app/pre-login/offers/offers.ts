import { Component } from '@angular/core';
import { Customer } from '../../services/customer';

@Component({
  selector: 'app-offers',
  standalone: false,
  templateUrl: './offers.html',
  styleUrl: './offers.css'
})
export class Offers {
 customers: any[] = [];

  constructor(private customerService: Customer) {}

  ngOnInit(): void {
    this.customerService.getCustomers().subscribe(data => {
      this.customers = data;
    });
  }
}
