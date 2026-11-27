import { Component, computed, inject, OnInit, signal, WritableSignal } from '@angular/core';
// import { flush } from '@angular/core/testing';
import { RouterLink } from '@angular/router';
// import { sign } from 'crypto';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '../../core/services/auth/auth.service';
import { CartService } from '../../core/services/cart/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {

  private readonly cookieService = inject(CookieService)

  private readonly cartService = inject(CartService)

  // logged:WritableSignal<boolean> = signal(false)
  logged=signal<boolean>(false)

  cartBadge=computed(()=>this.cartService.count())

  ngOnInit(): void {
    if (this.cookieService.get('token')) {
      this.logged.set(true)

      this.cartService.getCount()
    }
  }


  private readonly authService = inject(AuthService)

  logout(){
    this.authService.logout()
    // window.location.reload();
  }
}
