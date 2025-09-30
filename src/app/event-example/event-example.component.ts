import { Component} from '@angular/core';
import { FormsModule, NgModel} from '@angular/forms';


@Component({
  selector: 'app-event-example',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './event-example.component.html',
  styleUrl: './event-example.component.css'
})
export class EventExampleComponent {
  count:number=0;
  increment(){
    this.count++;
  }
  decrement(){
    this.count--;
  }

  name:string="";
  handleChange(event:any){
    this.name=event.target.value;
  }
  
  mobileNo:string="";
  email:string="";

  saveData(){
    let fromObj={
      "mobileNo":this.mobileNo,
      "email":this.email
    }
  }
}