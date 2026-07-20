import { Component, OnInit , input , output, signal} from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../../core/services/auth-services/auth-service';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}
  // Properties state componant 
    username = '';
    isOpen = input.required<boolean>();
    close = output<void>();
    isConfirmingLogout = false;
    //loccal reactive state for countdown timer
    countdown = signal(5);

      private logoutTimer?: ReturnType<typeof setInterval>;

      logout() {
        this.authService.logout();
      }
      ngOnInit() {
        this.username = this.authService.getUsername();
      } 
      // Method to toggle the profile menu
      openProfileMenu() {
        // this.isOpen = !this.isOpen;
      }
      closeProfileMenu() {
        this.close.emit();
        this.cancelLogout();
        this.isConfirmingLogout = false;
        this.countdown.set(5);
      }
      // Method to start the logout confirmation process
      startConfirmLogout() {
        clearInterval(this.logoutTimer);

        this.isConfirmingLogout = true;
        this.countdown.set(5);
        // Start the countdown timer
        this.logoutTimer = setInterval(() => {
          this.countdown.update((value) => value - 1);
          if (this.countdown() === 0) {
            clearInterval(this.logoutTimer);
            this.logout();
            this.router.navigate(['/auth']);
          }
        }, 500);
      }
      // Method to cancel the logout confirmation process
      cancelLogout() {
        if (this.logoutTimer) {
          clearInterval(this.logoutTimer);
        }
        this.countdown.set(5);
        this.isConfirmingLogout = false;
        this.close.emit();
      }
      ngOnDestroy() {
        this.cancelLogout();
      }








}
