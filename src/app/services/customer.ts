import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Customer {
   private apiUrl = 'http://localhost:3000/api/customers';

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

   addCustomer(customer: any): Observable<any> {
    return this.http.post(this.apiUrl, customer);
  }

    searchCustomers(name: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/search?name=${name}`);
  }

  getOrder(id:string): Observable<any[]> {
    return this.http.get<any[]>(`${'http://localhost:3000/api/order'}?id=${id}`);
  }

}
