import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { AuthService } from '../../../core/services/auth-services/auth-service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register implements OnInit {
  constructor(private $authService: AuthService,
    private fb: FormBuilder,
    private router: Router,
    private toaster: ToastrService,
    private cdr : ChangeDetectorRef
  ) { }

  isSubmitted: boolean = false;
  registerForm!: FormGroup;
  selectedFileName = 'Choose an image';
  // create form 
  ngOnInit(): void {
    this.createForm();

  }
  createForm() {
    this.registerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      avatarImg: ['assets/img/default-avatar.png']
    });
  }
  // patch form 
  // تحويل الصورة لبيس 64
  previewImage: string | ArrayBuffer | null = null;
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    this.selectedFileName = file.name;
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewImage = reader.result;
        this.registerForm.patchValue({
          avatarImg: reader.result as string
        });
        // update avatarimg 
        this.registerForm.get('avatarImg')?.updateValueAndValidity();
      };
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    //when i click btn desiable
    this.isSubmitted = true;
    if (this.registerForm.invalid) {
      this.isSubmitted = false;
      this.toaster.error('Please fill in all required fields.', 'Form Invalid');
      return;
    }
    if (this.registerForm.value.password !== this.registerForm.value.confirmPassword) {
      this.isSubmitted = false;
      this.toaster.warning('Passwords do not match.', 'Validation Error');
      return;
    }
    this.$authService.checkEmail(this.registerForm.value.email!).subscribe({
      next: (emailExists) => {
        if (emailExists) {
          this.cdr.detectChanges();
          this.isSubmitted = false;
            this.toaster.info('Email already exists. Please use a different email or log in.', 'Registration Error');
          this.router.navigate(['/auth/login']);

        } else {
          const userData = { ...this.registerForm.value };
          delete userData.confirmPassword;
          this.$authService.register(userData as any).subscribe({
            next: (user) => {

              this.isSubmitted = false;
              this.cdr.detectChanges();
              this.registerForm.reset();
                    this.toaster.success('Registration successful! ', 'Registration Success');
              this.router.navigate(['/tasks']);
            },
            error: (err) => {
              this.cdr.detectChanges();
              this.isSubmitted = false;
                    this.toaster.error('An error occurred during registration. Please try again later.', 'Server Error');
            }
          });
        }
      },
      error: (err) => {
        this.cdr.detectChanges();
        this.isSubmitted = false;
        this.toaster.error('An error occurred during login. Please try again later.', 'Server Error');
        this.cdr.detectChanges();
      }
    }
    );
  }
}
