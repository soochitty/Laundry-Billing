import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-garments',
  standalone: false,
  templateUrl: './add-garments.html',
  styleUrl: './add-garments.css'
})
export class AddGarments {

  constructor(private router: Router) {

  }


  selectedService = 'Dry Clean'; // Default selected value
  selectedGarmentTypes = 'Mens'
  services = ['Dry Clean', 'Steam Iron', 'Wash N Fold', 'Wash N Iron', 'Shoes Cleaning', 'Alteration']
  typesofGarments = {
    mensClothes: [
      { name: 'Shirts', price: '99', image: 'assets/Images/mens/shirt.jpg' },
      { name: 'Premium Shirts', price: '149', image: 'assets/Images/mens/shirt-premium.jpeg' },
      { name: 'T-Shirts', price: '99', image: 'assets/Images/mens/t-shirt.webp' },
      { name: 'Pants', price: '99', image: 'assets/Images/mens/pants.jpeg' },
      { name: 'Joggers', price: '99', image: 'assets/Images/mens/joggers.jpg' },
      { name: 'Jeans', price: '99', image: 'assets/Images/mens/jeans.webp' },
      { name: 'Shorts', price: '99', image: 'assets/Images/mens/shorts.webp' },
      { name: 'Kurta', price: '99', image: 'assets/Images/mens/kurta.jpg' },
      { name: 'Designer Kurta', price: '149', image: 'assets/Images/mens/kurta desinger.jpg' },
      { name: 'Lungis/Dhotis', price: '99', image: 'assets/Images/mens/dhoti.jpg' },
      { name: 'Sweatshirt', price: '149', image: 'assets/Images/mens/sweatshirt.webp' },
      { name: 'Hoodie', price: '149', image: 'assets/Images/mens/hoodie.webp' },
      { name: 'Waistcoat', price: '149', image: 'assets/Images/mens/waist coat.webp' },
      { name: 'Sweater', price: '149', image: 'assets/Images/mens/sweater.jpg' },
      { name: 'Jacket', price: '199', image: 'assets/Images/mens/jackets.jpg' },
      { name: 'Blazer', price: '199', image: 'assets/Images/mens/blazer.avif' },
      { name: 'Sherwani', price: '299', image: 'assets/Images/mens/sherwani.webp' },
      { name: 'Designer Sherwani', price: '399', image: 'assets/Images/mens/sherwani desinger.webp' },
      { name: 'Winter Jacket', price: '199', image: 'assets/Images/mens/winter jacket.webp' },
      { name: 'Leather Jacket', price: '₹399', image: 'assets/Images/mens/leather jackets.jpg' },
      { name: 'Tie', price: '99', image: 'assets/Images/mens/tie.jpg' },
      { name: 'Mufflers', price: '99', image: 'assets/Images/mens/muffler.png' },
      { name: 'Cap', price: '₹99', image: 'assets/Images/mens/cap.webp' },
      { name: 'Hand Gloves', price: '99', image: 'assets/Images/mens/gloves.webp' }
    ],
    womensClothes: [
      { name: 'Shirts/T-shirts/Blouses', price: '99', image: 'assets/Images/womens/shirt.avif' },
      { name: 'Designer Blouses', price: '149', image: 'assets/Images/womens/blouse desinger.webp' },
      { name: 'Trousers', price: '99', image: 'assets/Images/womens/trouser.jpg' },
      { name: 'Legging', price: '99', image: 'assets/Images/womens/leggins.jpg' },
      { name: 'Jeans', price: '99', image: 'assets/Images/womens/jeans.jpg' },
      { name: 'Pyjama', price: '99', image: 'assets/Images/womens/payjamas.webp' },
      { name: 'Kurta Plain', price: '99', image: 'assets/Images/womens/kurta.jpg' },
      { name: 'Kurta Heavy', price: '199', image: 'assets/Images/womens/desinger kurta.webp' },
      { name: 'Designer Kurta', price: '149', image: 'assets/Images/womens/desinger kurta.webp' },
      { name: 'Shorts/Skirts', price: '99', image: 'assets/Images/womens/skirt short.jpg' },
      { name: 'Long Skirts', price: '149', image: 'assets/Images/womens/skirt long.jpg' },
      { name: 'Palazo', price: '99', image: 'assets/Images/womens/palazzo.webp' },
      { name: 'Shrug', price: '149', image: 'assets/Images/womens/shrug.jpg' },
      { name: 'Patticoat', price: '99', image: 'assets/Images/womens/petticoat.webp' },
      { name: 'Dupatta', price: '99', image: 'assets/Images/womens/dupatta.webp' },
      { name: 'Dupatta Heavy', price: '149', image: 'assets/Images/womens/dupatta heavy.avif' },
      { name: 'Scarf', price: '99', image: 'assets/Images/womens/scarf.avif' },
      { name: 'Shawl', price: '199', image: 'assets/Images/womens/shawl.png' },
      { name: 'Night Gowns', price: '99', image: 'assets/Images/womens/night gown.webp' },
      { name: 'Designer Gowns', price: '399', image: 'assets/Images/womens/designer gown.jpg' },
      { name: 'One Piece', price: '99', image: 'assets/Images/womens/one piece.jpg' },
      { name: 'Sweater', price: '99', image: 'assets/Images/womens/sweater.jpg' },
      { name: 'Hoodies', price: '149', image: 'assets/Images/womens/hoddie.avif' },
      { name: 'Jumpsuit', price: '199', image: 'assets/Images/womens/jumpsuit.webp' },
      { name: 'Blazer', price: '199', image: 'assets/Images/womens/blazer.jpg' },
      { name: 'Leather Pant', price: '₹199 ', image: 'assets/Images/womens/leather pant.jpg' },
      { name: 'Overcoat', price: '299', image: 'assets/Images/womens/overcoat.jpg' },
      { name: 'Saree', price: '199', image: 'assets/Images/womens/saree plain.jpg' },
      { name: 'Designer Saree', price: '299', image: 'assets/Images/womens/saree heavy.webp' },
      { name: 'Gaghra', price: '299', image: 'assets/Images/womens/ghagra.webp' },
      { name: 'Designer Gaghra', price: '399', image: 'assets/Images/womens/lehnga heavy.png' },
      { name: 'Anarkali', price: '199', image: 'assets/Images/womens/anarkali.jpg' },
      { name: 'Designer Anarkali', price: '299', image: 'assets/Images/womens/anarkali desinger.jpg' },
      { name: 'Vest', price: '49', image: 'assets/Images/womens/vest.png' }
    ],
    houseHold: [
      { name: 'Napkin/Handtowel', price: '₹49', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Pillow Cover', price: '₹49', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Cusion Cover', price: '₹49', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Doormat', price: '₹99', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Bath Towel', price: '₹149', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Hand Gloves', price: '₹99', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Cap', price: '₹99', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Bathrobe', price: '₹149', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Single Bedsheet', price: '₹149', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Double Bedsheet', price: '₹199', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Blanket/Quilt Single', price: '₹299', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Blanket/Quilt Double', price: '₹399', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Soft Toys (small)', price: '₹99', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Soft Toys (medium)', price: '₹199', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Soft Toys (large)', price: '₹299', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Soft Toys (extra large)', price: '₹499', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Bed Cover Single', price: '₹199', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Bed Cover Double', price: '₹299', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Pillow', price: '₹199', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Cushion (small)', price: '₹199', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Cushion (medium)', price: '₹299', image: '../../../assets/Images/shirt.jpg' },
      { name: 'Cushion (large)', price: '₹399', image: '../../../assets/Images/shirt.jpg' }
    ],
    footwear: [
      { name: 'Flipflops / Sandals', price: '₹199' },
      { name: 'Sports Shoes', price: '₹299' },
      { name: 'Leather Shoes', price: '₹499' },
      { name: 'Premium Sneakers', price: '₹399' },
      { name: 'Boots', price: '₹499' },
      { name: 'Kids Shoes', price: '₹199' }
    ]
  }

  selectedGarment: any

  quantity: number = 1
  price: number = 0
  Number = Number
  showModal: boolean = false
  topUpserviceType: string = ''

  order = {
    id: '',
    garment: '',
    quantity: 0,
    price: 0,
    garmentType: '',
    topupservice: '',
    topupPrice: 0,
    brand: '',
    garmentImage: '',
    serviceType: '',
    defect: '',
    color: ''
  }


  selectGarment(garments: any) {
    this.selectedGarment = garments
    this.price = garments.price
    this.quantity = 1

  }

  handleServiceSave(event: any) {
    switch (this.topUpserviceType) {
      case 'Top Up':
        this.order.topupservice = event.services
        this.order.topupPrice = event.totalPrice
        break;
      case 'Brands':
        this.order.brand = event.brand
        break;

      default:
        break;
    }
    console.log('Selected Services:', event);
  }

  addOeder() {
    if (this.selectedService == '' || this.selectedService == undefined) {
      alert("Please select the service.")
    }
    else if (this.selectedGarmentTypes == '' || this.selectedGarmentTypes == undefined) {
      alert("please select Garment Type")
    }
    else if (this.selectedGarment == '' || this.selectedGarment == undefined) {
      alert("please select Garment")
    }
    else {

      this.order.garment = this.selectedGarment.name
      this.order.garmentImage = this.selectedGarment.image
      this.order.price = Number(this.price)
      this.order.quantity = this.quantity
      this.order.serviceType = this.selectedService
      this.order.garmentType = this.selectedGarmentTypes

      let cart: any = sessionStorage.getItem('orders');
      cart = cart ? JSON.parse(cart) : [];
      this.order.id = cart.length + 1

      this.router.navigate(['/create-order'], { state: this.order });

    }

  }
}
