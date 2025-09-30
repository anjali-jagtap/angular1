import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponentAComponent } from "./component-a/component-a.component";
// import { DataBindingComponent } from "./data-binding/data-binding.component";     DataBindingComponent
// import { PipesExampleComponent } from "./pipes-example/pipes-example.component";   PipesExampleComponent
// import { EventExampleComponent } from "./event-example/event-example.component";   EventExampleComponent
//import { ProductFormComponent } from "./product-form/product-form.component";      ProductFormComponent


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ComponentAComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'my-app';
}
