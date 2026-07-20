import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
isProfileMenuOpen = signal(false);
openProfileMenu() {
  this.isProfileMenuOpen.set(true);   
}
closeProfileMenu() {
  this.isProfileMenuOpen.set(false);
}
}
