import { Component, computed, inject, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart/cart.service';
// import { Icart } from '../../core/models/cart/cart.interface';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit{
  

  private readonly cartService = inject(CartService);

  cart:WritableSignal<Icart> = signal({} as Icart)
  // cart:WritableSignal<Icart[]> = signal([])

  

  

  ngOnInit(): void {
    this.getcart()
  }

  getcart(){
    this.cartService.getCart().subscribe({
      next:(res)=>{
        console.log(res.data)
        this.cart.set(res.data)
      },
      error:(err)=>{
        console.log(err.error)
      }
    })
  }


  quantitycart(productId:string,count:number){
    this.cartService.qauntityCart(productId,count).subscribe({
      next:(res)=>{
        console.log(res)
        this.getcart()
        
      },
      error:(err)=>{
        console.log(err.error)
      }
    })
  }

  deletecart(productId:string){
    this.cartService.deleteCart(productId).subscribe({
      next:(res)=>{
        console.log(res)
        this.getcart()
        this.cartService.getCount()
        
      },
      error:(err)=>{
        console.log(err.error)
      }
    })
  }

  clearcart(){
    this.cartService.clearCart().subscribe({
      next:(res)=>{
        console.log(res)
        this.getcart()
           this.cartService.getCount()
        
      },
      error:(err)=>{
        console.log(err.error)
      }
    })
  }

  // remove(id: string) {
  //   this.cartItems.update(items => items.filter(i => i._id !== id));
  // }

  
}