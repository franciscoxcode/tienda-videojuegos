import { Component } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
  constructor(private router: Router) {}

  onLogout() {
    localStorage.removeItem('loggedUser');
    localStorage.removeItem('users');
    this.router.navigate(['/auth/login']);
  }
}
