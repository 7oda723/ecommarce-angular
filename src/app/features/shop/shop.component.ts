import { Component, inject, InputSignal, signal, WritableSignal } from '@angular/core';
import { ProductsService } from '../../core/services/products/products.service';
import { ProductsComponent } from './components/products/products.component';

@Component({
  selector: 'app-shop',
  imports: [ProductsComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent {

  private readonly productService = inject(ProductsService)

  
  loading:WritableSignal<boolean> = signal(false)

  products:WritableSignal<Iproduct[]> = signal([])

  ngOnInit(): void {
  
    this.allProducts();
  }

 allProducts() {

  this.loading.set(true)

    this.productService.products().subscribe({
      next: (res) => {
        console.log(res);
        this.products.set(res.data)

      
        setTimeout(() => {
          this.loading.set(false);
        }, 200);
  
      },
      error: (err) => {
        console.log(err.error);
        this.loading.set(false)
      },
    });
    
  }
}
