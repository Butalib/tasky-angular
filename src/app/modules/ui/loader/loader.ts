import { Component } from '@angular/core';
import { LoaderSrvice } from '../../../core/services/loader-srvices';
import { inject } from '@angular/core';
@Component({
  selector: 'app-loader',
  standalone: false,
  templateUrl: './loader.html',
  styleUrl: './loader.scss',
})
export class Loader {
  isLoading$;
  constructor(private loaderService:LoaderSrvice) {
    this.isLoading$ = this.loaderService.isLoading$;
  }
}
