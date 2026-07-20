import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { StateMangmentModule } from './modules/ui/state-mangment-module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr'; 

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HttpClientModule } from '@angular/common/http';
@NgModule({
  declarations: [App],
  imports: [
    BrowserModule, AppRoutingModule, HttpClientModule , StateMangmentModule ,
     BrowserAnimationsModule, ToastrModule.forRoot()
    ],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule { }
