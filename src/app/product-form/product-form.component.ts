import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent {
  price:number | null = null ;
 quantity:number | null = null;
 totalPrice:number | null = null;

 calculateTotalPrice(){
  console.log("Price",this.price);
  console.log("quantity",this.quantity);

  if(this.quantity && this.quantity > 0 && this.price  && this.price > 0) {
     this.totalPrice = this.price * this.quantity;
  }
 }
}
