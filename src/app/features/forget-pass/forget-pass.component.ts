import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth/auth.service';
import { email } from '@angular/forms/signals';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forget-pass',
  imports: [ReactiveFormsModule],
  templateUrl: './forget-pass.component.html',
  styleUrl: './forget-pass.component.css',
})
export class ForgetPassComponent {

  laoding: WritableSignal<boolean> = signal(false);

  currentStep=signal(1)

    emailForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
});

codeForm = new FormGroup({
  resetCode: new FormControl('', [Validators.required]),
});

resetForm = new FormGroup({
  newPassword: new FormControl('', [Validators.required, Validators.minLength(6)]),
});

  private readonly authService = inject(AuthService)

  submitEmail(){

    if (this.emailForm.valid) {

    this.laoding.set(true)

    this.authService.forgetPass(this.emailForm.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.currentStep.set(2)

        this.laoding.set(false)
      },

      error:(err)=>{
        console.log(err);

        this.laoding.set(false)
        
      }
    })
  }
  }
  submitCode(){
    this.laoding.set(true)

    this.authService.verifyResetCode(this.codeForm.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.currentStep.set(3)

        this.laoding.set(false)
      },

      error:(err)=>{
        console.log(err);

        this.laoding.set(false)
        
      }
    })
  }

  private readonly router = inject(Router)
  submitResetFrom(){
    this.laoding.set(true)

    let payload = {
      email:this.emailForm.get('email')?.value,
      newPassword:this.resetForm.get('newPassword')?.value,
    }

    this.authService.resetPassword(payload).subscribe({
      next:(res)=>{
        console.log(res);
        // this.currentStep.set(3)

        this.laoding.set(false)

        this.router.navigate(['/home'])
      },

      error:(err)=>{
        console.log(err);

        this.laoding.set(false)
        
      }
    })
  }


}
