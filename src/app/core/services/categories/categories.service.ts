import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private readonly httpClient = inject(HttpClient);

  category(): Observable<any>{
   return this.httpClient.get(`${environment.baseURL}/api/v1/categories`)
  }

  specificCategory(id:string): Observable<any>{
   return this.httpClient.get(`${environment.baseURL}/api/v1/categories/${id}`)
  }


}
