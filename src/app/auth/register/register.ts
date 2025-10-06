import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsersService } from '../../services/users';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  username = '';
  password = '';
  confirmPassword = '';
  message = '';

  constructor(private usersService: UsersService) {}

  onRegister() {
    if (this.password !== this.confirmPassword) {
      this.message = 'Las contraseñas no coinciden.';
      return;
    }

    const success = this.usersService.register(this.username, this.password);
    if (success) {
      this.message = '✅ Usuario registrado correctamente.';
    } else {
      this.message = '⚠️ El usuario ya existe.';
    }
  }
}
