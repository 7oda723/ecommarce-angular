import { Component, inject, input, InputSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../../core/services/cart/cart.service';

@Component({
  selector: 'app-product-product',
  imports: [RouterLink],
  templateUrl: './product-product.component.html',
  styleUrl: './product-product.component.css',
})
export class ProductProductComponent {
  pro:InputSignal<Iproduct> = input({} as Iproduct)

  private readonly cart = inject(CartService);

  addCart(productId:string){
    this.cart.addCart(productId).subscribe({
      next:(res)=>{
        console.log(res);
        this.cart.getCount()
        
      },

      error:(err)=>{
        console.log(err.error);
        
      }
    })
  }
}

