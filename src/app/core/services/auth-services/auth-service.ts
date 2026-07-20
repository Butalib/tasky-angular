import { Injectable } from '@angular/core';
import { ApiService } from '../apiService';
import { IUser } from '../../interfaces/user';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private apiService: ApiService) { }

  login(email: string, password: string) {

    return this.apiService.get<IUser[]>('users')
      .pipe(
        map(users => {
          const user = users.find(
            u => u.email === email &&
              u.password === password
          );
          if (user) {
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', user.name);
            return true;
          }
          return false;
        })
      );

  }
  //register glass morphism effect
  register(user: IUser) {
    return this.apiService.post<IUser>('users', user);
  }


  // logout
  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('username');
    
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  checkEmail(email: string) {
    return this.apiService.get<IUser[]>('users')
      .pipe(
        map(users => {
          const user = users.find(u => u.email === email);
          return user; 
        })
      );
  }
  getUsername(): string {
    return localStorage.getItem('username') || '';
}


}
