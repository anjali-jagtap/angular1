
import { CurrencyPipe, DatePipe, DecimalPipe, SlicePipe } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes-example',
  standalone: true,
  imports: [DatePipe,CurrencyPipe,DecimalPipe,SlicePipe],
  templateUrl: './pipes-example.component.html',
  styleUrl: './pipes-example.component.css'
})
export class PipesExampleComponent {
  todayDate=new Date();
  price:number=30000;
  num:number=123456.45678;
  str:string="Hello Angular";
}
