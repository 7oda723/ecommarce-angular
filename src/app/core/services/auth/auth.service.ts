import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly httpClient = inject(HttpClient);

  signUp(data:object):Observable<any>{
    return this.httpClient.post(`${environment.baseURL}/api/v1/auth/signup`,data)
  }

  signIn(data:object):Observable<any>{
    return this.httpClient.post(`${environment.baseURL}/api/v1/auth/signin`,data)
  }

  forgetPass(data:object):Observable<any>{
    return this.httpClient.post(`${environment.baseURL}/api/v1/auth/forgotPasswords`,data)
  }

  verifyResetCode(data:object):Observable<any>{
    return this.httpClient.post(`${environment.baseURL}/api/v1/auth/verifyResetCode`,data)
  }

  changeMyPassword(data:object):Observable<any>{
    return this.httpClient.put(`${environment.baseURL}/api/v1/users/changeMyPassword`,data)
  }

  resetPassword(data:object):Observable<any>{
    return this.httpClient.put(`${environment.baseURL}/api/v1/auth/resetPassword`,data)
  }

  private readonly cookieService = inject(CookieService);

  private readonly router = inject(Router);

  logout(){
    this.cookieService.delete('token')
    this.router.navigate(['/login'])
  }

  
}
