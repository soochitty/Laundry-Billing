import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-creat-order',
  standalone: false,
  templateUrl: './creat-order.html',
  styleUrl: './creat-order.css'
})
export class CreatOrder implements OnInit {
  orderForm: FormGroup;

  constructor(private fb: FormBuilder,
    private route: Router,
  ) {

    this.orderForm = this.fb.group({
      customerName: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.email]],
      address: [''],
      orderDate: [new Date(), Validators.required],
      deliveryDate: ['', Validators.required],
      deliverDateTime:[''],
      priceList: ['Default'],
      quantity: [0, Validators.required],
      pieces: [0, Validators.required],
      discountType: ['Flat'],
      discount: [0],
      tax: [0],
      grandTotal: [0],
      paymentMethod: ['Cash'],
      advance: [0]
    });
  }

  customer:any
  date = new Date()
  discountedAmount:any = 0
  taxes:boolean = true
  sGst:number = 9
  cGst:number = 9
  discountType:any = 'percent'
  discount:Number = 0 
  dueDate:any
  dueDateTime:any="17:30"
  ngOnInit(): void {
    let customer: any = sessionStorage.getItem('customer');
      this.customer = customer ? JSON.parse(customer) : [];
      
    const order = this.getCustomState();

    if (order != undefined && order != null) {
      this.addOrders(order)
    }
    else {
      let cart: any = sessionStorage.getItem('orders');
      cart = cart ? JSON.parse(cart) : [];
      if (cart.length > 1) {
        this.cart = cart
      }
    }

  }

  getCustomState<T = any>(): T | null {
  const state = history.state;

  if (!state) return null;

  // remove Angular's internal navigationId
  const { navigationId, ...customState } = state;
  return Object.keys(customState).length > 0 ? customState as T : null;
}


  redirect() {
    this.route.navigate(['add-garments'])
  }

  cart: any
  addOrders(order: any) {
    let cart: any = sessionStorage.getItem('orders');
    cart = cart ? JSON.parse(cart) : [];
    if (cart.length > 1) {
      const item = cart.find((item: any) => Number(item.id) === Number(order?.id));

      if (!item) {
        cart.push(order)
      }
    }
    else cart.push(order)

    sessionStorage.setItem('orders', JSON.stringify(cart))
    this.cart = cart
  }

  onSubmit() {
    if (this.orderForm.valid) {
      console.log('Order Data:', this.orderForm.value);
      alert('Order saved successfully!');
    }
  }



  removeItem(id: number) {
    this.cart = this.cart.filter((i:any) => i.id !== id);
  }

  editItem(item: any) {
    alert(`Editing ${item.name}`);
  }


  totalQuantity:Number=0

  getTotalQuantity()
  {
    var quantity = 0

    for (let i = 0; i < this.cart.length; i++) {
      quantity = this.cart[i]?.quantity + quantity;
      
    }
    this.totalQuantity = quantity
    return this.totalQuantity
  }

  getGrandTotal()
  {
    var totalPrice = 0
    for (let i = 0; i < this.cart.length; i++) {
      totalPrice = (Number(this.cart[i]?.quantity) * (Number(this.cart[i]?.price )+ Number(this.cart[i]?.topupPrice))) + totalPrice;
      
    }
    return totalPrice
  }

  getDiscountedAmount()
  {
    if(this.discountType == 'percent')
    {
      this.discountedAmount = this.getGrandTotal() * Number(this.discount)/100
    }
    else if(this.discountType == 'flat')
    {
this.discountedAmount = this.discount
    }
  }
}
