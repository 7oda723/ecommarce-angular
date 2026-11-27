import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly httpClient = inject(HttpClient);

  products(): Observable<any>{
    return this.httpClient.get(`${environment.baseURL}/api/v1/products`)
}

 specificProducts(id:string): Observable<any>{
    return this.httpClient.get(`${environment.baseURL}/api/v1/products/${id}`)
}
}