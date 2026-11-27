import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { log } from 'console';
import { ProductsService } from '../../core/services/products/products.service';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent implements OnInit {
  private readonly x = inject(ActivatedRoute);

  private readonly productS = inject(ProductsService)

  id=signal('')

  details:WritableSignal<Iproduct> = signal({} as Iproduct)
  
  ngOnInit(): void {
    this.idDetails()
  }

  idDetails(){
    this.x.paramMap.subscribe((param)=>{
      
        this.id.set(param.get('id')!)
        this.detail()
      },
      
      
  )}
  

  detail(){
    this.productS.specificProducts(this.id()).subscribe({
      next:(res)=>{
        console.log(res);
        this.details.set(res.data)
        
      },
      error:(err)=>{
        console.log(err.error);
        
      }
    })
  }



}
