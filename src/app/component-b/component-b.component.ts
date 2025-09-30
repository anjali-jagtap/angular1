import { Component,Input,Output} from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-component-b',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './component-b.component.html',
  styleUrl: './component-b.component.css'
})
export class ComponentBComponent {

  @Input() parentData:string='';

}
