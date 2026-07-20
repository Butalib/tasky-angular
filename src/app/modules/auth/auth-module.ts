import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { Login } from './login/login';
import { ReactiveFormsModule } from '@angular/forms';
import { Register } from './register/register';
import { StateMangmentModule } from '../ui/state-mangment-module';

@NgModule({
  declarations: [Login, Register],
  imports: [CommonModule, AuthRoutingModule, ReactiveFormsModule, StateMangmentModule],
})
export class AuthModule { }
