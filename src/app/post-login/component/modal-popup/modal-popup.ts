import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal-popup',
  standalone: false,
  templateUrl: './modal-popup.html',
  styleUrl: './modal-popup.css'
})
export class ModalPopup {
  @Output() close = new EventEmitter<void>();
  @Output() save = new EventEmitter<any>();
  @Input() serviceType: any

  services = [
    { name: 'On Hanger', price: 20, selected: false },
    { name: 'Starch', price: 15, selected: false },
    { name: 'Softener', price: 10, selected: false },
    { name: 'Roll Press', price: 25, selected: false },
    { name: 'Chemical Wash', price: 30, selected: false },
    { name: 'Delicate Special', price: 40, selected: false }
  ];

  selectedServices: any[] = [];
  totalPrice = 0;

  toggleService(service: any, event: any) {
    if (event.target.checked) {
      if (this.selectedServices.length >= 4) {
        event.target.checked = false;
        alert('You can select maximum 4 top-up services.');
        return;
      }
      service.selected = true;
    } else {
      service.selected = false;
    }
    this.updateSummary();
  }

  updateSummary() {
    this.selectedServices = this.services.filter(s => s.selected);
    this.totalPrice = this.selectedServices.reduce((sum, s) => sum + s.price, 0);
  }


  brands: string[] = ['Nike', 'Adidas', 'Puma', 'Levis'];
  selectedBrand: string | null = null;
  newBrand: string = '';

  addBrand() {
    if (this.newBrand.trim() && !this.brands.includes(this.newBrand)) {
      this.brands.push(this.newBrand.trim());
      this.newBrand = '';
    }
  }

  selectBrand(brand: string) {
    this.selectedBrand = brand;
  }


  defects: string[] = ['Fadded', 'Stained']
  newDefects: string = ''
  selectedDefect: string | null = null;

  proceed() {
    switch (this.serviceType) {
      case 'Top Up':
        this.save.emit({
          services: this.selectedServices,
          totalPrice: this.totalPrice
        });
        break;
      case 'Brands':
        this.save.emit({ brand: this.selectedBrand });
        break;

      default:
        break;
    }

    this.closeModal();
  }

  closeModal() {
    this.close.emit();
  }
}
