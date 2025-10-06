import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { UsersService } from '../../services/users';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  username = '';
  password = '';
  errorMessage = '';

  constructor(private usersService: UsersService) {}

  onLogin() {
    const success = this.usersService.login(this.username, this.password);
    if (!success) {
      this.errorMessage = 'Usuario o contraseña incorrectos.';
    }
  }
}
