import { Component, OnInit, inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-services/auth-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit  {
  constructor(
    private fb: FormBuilder,
    private $authService: AuthService,
    private router: Router,
    private toaster: ToastrService,
    private changeDetectorRef: ChangeDetectorRef
  ) { }
  isSubmitted: boolean = false;
  isloading:boolean = false;
  ngOnInit(): void {
    this.createForm();

  }
  // create form
  loginform!: FormGroup;
  createForm() {
    this.loginform = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    const email = this.loginform.value.email!;
    const password = this.loginform.value.password!;
    this.isSubmitted = true;
    this.isloading = true;
    this.$authService.login(email, password).subscribe({
      next: (isSuccess) => {
        if (isSuccess) {
          
          this.isSubmitted = false;
          this.isloading = false;
          this.changeDetectorRef.detectChanges();
          // if (this.loginform.invalid) {
          //   // this.isSubmitted = false;
          //   return;
          // }
          this.toaster.success('Login successful!', 'Success');
          this.router.navigate(['/tasks']);
        } else {
          this.isloading = false;
          this.changeDetectorRef.detectChanges(); 
          this.toaster.error('Invalid email or password.', 'Login Error');
        }
        // this.isSubmitted = false;
      },
      error: (err) => {
        
        this.toaster.error('An error occurred during login. Please try again later.', 'Server Error');

          this.isloading = false;
          this.changeDetectorRef.detectChanges();
 
      }
    });
  }




}

