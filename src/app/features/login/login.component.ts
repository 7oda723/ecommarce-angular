
import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth/auth.service';
import { CookieService } from 'ngx-cookie-service';
import { response } from 'express';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {

  msError = signal('');
  laoding: WritableSignal<boolean> = signal(false);

  login: FormGroup = new FormGroup({

    email: new FormControl('', {
      validators: [Validators.required, Validators.email]
    }),

    password: new FormControl('', {
      validators: [Validators.required, Validators.minLength(6)]
    })

  });

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cookieService = inject(CookieService);

  submit() {

    if (this.login.valid) {

      this.laoding.set(true);
      this.msError.set('');

      this.authService.signIn(this.login.value).subscribe({

        next: (res) => {
          console.log(res);

          this.cookieService.set('token',res.token)

          this.laoding.set(false);

          this.router.navigate(['/home']);
        },

        error: (err) => {
          console.log(err.error);

          this.laoding.set(false);
          this.msError.set(err.error?.message || 'Something went wrong');
        }

      });

    }
    else {
      this.login.markAllAsTouched();
    }

  }

}

