import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private users: { username: string; password: string }[] = [];
  private loggedUser: string | null = null;

  constructor(private router: Router) {}

  register(username: string, password: string): boolean {
    const userExists = this.users.some((u) => u.username === username);
    if (userExists) return false;

    this.users.push({ username, password });
    return true;
  }

  login(username: string, password: string): boolean {
    const user = this.users.find((u) => u.username === username && u.password === password);
    if (user) {
      this.loggedUser = username;
      this.router.navigate(['/main']);
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedUser = null;
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    return this.loggedUser !== null;
  }
}
