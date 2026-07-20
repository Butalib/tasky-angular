import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { StateMangmentRoutingModule } from './state-mangment-routing-module';
import { Loader } from './loader/loader';
import { BtnSpinner } from './btn-spinner/btn-spinner';

@NgModule({
  declarations: [Loader, BtnSpinner],
  imports: [CommonModule, StateMangmentRoutingModule],
  exports: [Loader, BtnSpinner],
})
export class StateMangmentModule { }
