import { Component, inject, signal, WritableSignal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { AuthService } from '../../core/services/auth/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {

  msError = signal('');
  laoding:WritableSignal<boolean> = signal(false)

  register:FormGroup = new FormGroup({

    name:new FormControl('',{
      validators:[Validators.required , Validators.pattern(/^[A-Z][a-z]+(?:\s[A-Z][a-z]+)*$/)]
  }),

    email:new FormControl('',{
      validators:[Validators.required,Validators.email]
  }),

  password:new FormControl('',{
      validators:[Validators.required,Validators.minLength(6)]
  }),

  rePassword:new FormControl('',{
      validators:[Validators.required,Validators.minLength(6)]
  }),

  phone:new FormControl('',{
      validators:[Validators.required]
  }),

  },{validators:this.confrimPass})

  confrimPass(x:AbstractControl){
    return x.get('password')?.value === x.get('rePassword')?.value ? null : {missmatch:true}
  }

  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)

  submit(){
  if (this.register.valid) {

    this.laoding.set(true)

    console.log(this.register.value);
    
    this.authService.signUp(this.register.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.laoding.set(false)

        this.router.navigate(['/login'])

        
        
        
      },

      error:(err)=>{
        console.log(err.error);

        this.laoding.set(false)
        
        
        this.msError.set(err.error?.message || 'Something went wrong');
      }
    })
  }
  else{
    this.register.markAllAsTouched()
  }
}
}

