import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Customer } from '../../services/customer';

@Component({
  selector: 'app-add-customer',
  standalone: false,
  templateUrl: './add-customer.html',
  styleUrl: './add-customer.css'
})
export class AddCustomer {

    customerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private customerService:Customer

  ) {
    this.customerForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
    });
  }

  onSubmit() {
    if (this.customerForm.valid) {
      console.log('Customer Data:', this.customerForm.value);
       this.customerService.addCustomer(this.customerForm.value).subscribe(response => {
      alert(response.message);
    });
      this.customerForm.reset();
    }
  }
}
