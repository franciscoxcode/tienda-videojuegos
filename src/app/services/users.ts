import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private loggedUser: string | null = null;

  constructor(private router: Router) {
    // Cargar usuario activo desde localStorage (si existe)
    this.loggedUser = localStorage.getItem('loggedUser');
  }

  register(username: string, password: string): boolean {
    const users = this.getUsers();

    const userExists = users.some((u) => u.username === username);
    if (userExists) return false;

    users.push({ username, password });
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  login(username: string, password: string): boolean {
    const users = this.getUsers();

    const user = users.find((u) => u.username === username && u.password === password);
    if (user) {
      this.loggedUser = username;
      localStorage.setItem('loggedUser', username);
      this.router.navigate(['/main']);
      return true;
    }
    return false;
  }

  logout(): void {
    this.loggedUser = null;
    localStorage.removeItem('loggedUser');
    this.router.navigate(['/auth/login']);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('loggedUser') !== null;
  }

  private getUsers(): { username: string; password: string }[] {
    const usersData = localStorage.getItem('users');
    return usersData ? JSON.parse(usersData) : [];
  }
}
