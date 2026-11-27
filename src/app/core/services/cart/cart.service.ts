import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { count } from 'console';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly httpClient = inject(HttpClient);

  count = signal<number>(0);

  getCount(){
    this.getCart().subscribe({
      next:(res)=>{
        this.count.set(res.numOfCartItems)
      }
    })
  }
  getCart():Observable<any>{
    return this.httpClient.get(`${environment.baseURL}/api/v2/cart`)
  }

  deleteCart(productId:string):Observable<any>{
    return this.httpClient.delete(`${environment.baseURL}/api/v2/cart/${productId}`)
  }

  clearCart():Observable<any>{
    return this.httpClient.delete(`${environment.baseURL}/api/v2/cart`)
  }

  qauntityCart(productId:string , count:number):Observable<any>{
    return this.httpClient.put(`${environment.baseURL}/api/v2/cart/${productId}`,{count})
  }


  addCart(productId:string):Observable<any>{
    return this.httpClient.post(`${environment.baseURL}/api/v2/cart`,{productId})
  }
  
}
