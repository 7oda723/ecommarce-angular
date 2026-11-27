// import { Component, inject, input, InputSignal, OnInit, signal, Signal, WritableSignal } from '@angular/core';
// import { CategoriesComponent } from '../categories/categories.component';
// import { CategoriesService } from '../../core/services/categories/categories.service';
// import { log } from 'console';

// @Component({
//   selector: 'app-home',
//   imports: [CategoriesComponent],
//   templateUrl: './home.component.html',
//   standalone: true,
// })
// export class HomeComponent implements OnInit{
//   private readonly categoriesService = inject(CategoriesService)


//   categorie:WritableSignal<Icategories[]> = signal([])

//   ngOnInit(): void {
//     this.allCategory()
    
    
//   }

//   allCategory(){
//     this.categoriesService.category().subscribe({
//       next:(res)=>{
//         console.log(res.data);

//         this.categorie.set(res.data)
//       },
//       error:(err)=>{
//         console.log(err.error);
        
//       }
//     })
//   }
// }
import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoriesComponent } from '../categories/categories.component';
import { CategoriesService } from '../../core/services/categories/categories.service';
import { ProductCartComponent } from './components/product-cart/product-cart.component';
import { ProductsService } from '../../core/services/products/products.service';
import { ProductProductComponent } from './components/product-product/product-product.component';
import { RouterOutlet, RouterLink } from '@angular/router';
import Swiper from 'swiper';


@Component({
  selector: 'app-home',
  imports: [ProductCartComponent, ProductProductComponent, RouterOutlet, RouterLink],
  schemas:[CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  standalone: true,
})
export class HomeComponent implements OnInit {
  private readonly categoriesService = inject(CategoriesService);
  private readonly productService = inject(ProductsService);

  categorie:WritableSignal<Icategories[]> = signal([]);
  products:WritableSignal<Iproduct[]> = signal([])

  ngOnInit(): void {
    this.allCategory();
    this.allProducts();
  }

  allCategory() {
    this.categoriesService.category().subscribe({
      next: (res) => {
        this.categorie.set(res.data);
      },
      error: (err) => {
        console.log(err.error);
      },
    });
  }

  allProducts() {
    this.productService.products().subscribe({
      next: (res) => {
        console.log(res);
        this.products.set(res.data)
        
      },
      error: (err) => {
        console.log(err.error);
      },
    });
    
  }
}