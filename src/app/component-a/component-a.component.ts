import { Component} from '@angular/core';
import { ComponentBComponent } from "../component-b/component-b.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-component-a',
  standalone: true,
  imports: [ComponentBComponent,FormsModule],
  templateUrl: './component-a.component.html',
  styleUrl: './component-a.component.css'
})
export class ComponentAComponent {

  message1:string='';
  data:string='';
  sendData(){
    this.data=this.message1;

  }

}
