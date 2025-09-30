import { UpperCasePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  standalone: true,
  imports: [],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {
  msg:string="Hello Welcome";
  employee={
    name:"John",
    designation:"Angular Dev",
    age:22,
    city:"Pune"
  }
  product={
    productName:"Headphone",
    price:15000,
    imgURL:"https://thf.bing.com/th/id/OPAC.fIxAVKGOlu7a4Q474C474?w=592&h=550&o=5&dpr=1.3&pid=21.1",
    available:false
  }
}
