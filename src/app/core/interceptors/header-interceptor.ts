import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';

export const headerInterceptor: HttpInterceptorFn = (req, next) => {

  let cookie = inject(CookieService)

  if (req.url.includes('cart') || req.url.includes('orders') || req.url.includes('wishlist') || req.url.includes('reviews') || req.url.includes('addresses') || req.url.includes('user')) {
    if (cookie.check('token')) {
      req = req.clone({
        setHeaders:{
          token:cookie.get('token')
        }
      })
    }
  }


  return next(req);
};
