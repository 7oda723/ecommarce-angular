import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'app-product-cart',
  imports: [],
  templateUrl: './product-cart.component.html',
  styleUrl: './product-cart.component.css',
})
export class ProductCartComponent {
  cate: InputSignal <Icategories> = input({} as Icategories)
}
